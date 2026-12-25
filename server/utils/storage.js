import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import Contact from '../models/Contact.js';
import Consultation from '../models/Consultation.js';
import Blog from '../models/Blog.js';
import Subscriber from '../models/Subscriber.js';
import { isDatabaseReady } from '../config/db.js';
import blogSeed from '../data/blogSeed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '..', 'data');

const contactsFile = path.join(dataDir, 'contacts.json');
const consultationsFile = path.join(dataDir, 'consultations.json');
const blogsFile = path.join(dataDir, 'blogs.json');
const subscribersFile = path.join(dataDir, 'subscribers.json');

const writeQueues = new Map();

function enqueueWrite(file, task) {
  const previous = writeQueues.get(file) || Promise.resolve();
  const next = previous.then(task, task);
  writeQueues.set(file, next);
  next
    .finally(() => {
      if (writeQueues.get(file) === next) writeQueues.delete(file);
    })
    .catch(() => {});
  return next;
}

async function ensureDataDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

async function readJson(file, fallback) {
  try {
    const raw = await fs.readFile(file, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    console.error(`[storage] Could not read ${path.basename(file)}:`, error.message);
    return fallback;
  }
}

async function writeJson(file, value) {
  await ensureDataDir();
  const temporary = `${file}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(value, null, 2), 'utf8');
  await fs.rename(temporary, file);
}

export function createReference(prefix = 'EP') {
  const stamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${stamp}-${random}`;
}

function normaliseBlog(post) {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    author: post.author,
    readTime: post.readTime,
    date: new Date(post.date).toISOString(),
    image: post.image || '',
    tags: post.tags || [],
    published: post.published !== false,
  };
}

export async function seedBlogs() {
  const seeded = blogSeed.map(normaliseBlog);

  if (isDatabaseReady()) {
    try {
      await Blog.bulkWrite(
        seeded.map((post) => ({
          updateOne: {
            filter: { slug: post.slug },
            update: { $set: post },
            upsert: true,
          },
        }))
      );
      console.log(`[db] Seeded ${seeded.length} blog posts.`);
    } catch (error) {
      console.warn('[db] Blog seed failed:', error.message);
    }
  }

  try {
    await writeJson(blogsFile, seeded);
  } catch (error) {
    console.warn('[storage] Could not write blog fallback file:', error.message);
  }

  return seeded;
}

export async function listBlogs(category) {
  const query = { published: true };
  if (category && category !== 'All') query.category = category;

  if (isDatabaseReady()) {
    try {
      const posts = await Blog.find(query).sort({ date: -1 }).lean();
      return posts.map(normaliseBlog);
    } catch (error) {
      console.warn('[db] Falling back to JSON blog list:', error.message);
    }
  }

  const posts = await readJson(blogsFile, blogSeed.map(normaliseBlog));
  return posts
    .filter((post) => post.published !== false)
    .filter((post) => !category || category === 'All' || post.category === category)
    .map(normaliseBlog)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export async function getBlogBySlug(slug) {
  if (isDatabaseReady()) {
    try {
      const post = await Blog.findOne({ slug, published: true }).lean();
      if (post) return normaliseBlog(post);
    } catch (error) {
      console.warn('[db] Falling back to JSON blog lookup:', error.message);
    }
  }

  const posts = await readJson(blogsFile, blogSeed.map(normaliseBlog));
  const post = posts.find((entry) => entry.slug === slug && entry.published !== false);
  return post ? normaliseBlog(post) : null;
}

export async function persistContact(payload) {
  const record = {
    ...payload,
    status: 'new',
    source: payload.source || 'contact-page',
  };

  if (isDatabaseReady()) {
    try {
      const document = await Contact.create(record);
      return document.toObject();
    } catch (error) {
      console.warn('[db] Contact save failed, using JSON fallback:', error.message);
    }
  }

  return enqueueWrite(contactsFile, async () => {
    const items = await readJson(contactsFile, []);
    const saved = {
      ...record,
      _id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    items.unshift(saved);
    await writeJson(contactsFile, items);
    return saved;
  });
}

export async function persistConsultation(payload) {
  const record = {
    ...payload,
    status: 'new',
    source: payload.source || 'consultation-modal',
  };

  if (isDatabaseReady()) {
    try {
      const document = await Consultation.create(record);
      return document.toObject();
    } catch (error) {
      console.warn('[db] Consultation save failed, using JSON fallback:', error.message);
    }
  }

  return enqueueWrite(consultationsFile, async () => {
    const items = await readJson(consultationsFile, []);
    const saved = {
      ...record,
      preferredDate: new Date(record.preferredDate).toISOString(),
      _id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    items.unshift(saved);
    await writeJson(consultationsFile, items);
    return saved;
  });
}

export async function persistSubscriber(payload) {
  const email = String(payload.email || '').trim().toLowerCase();
  const record = {
    email,
    status: 'subscribed',
    source: payload.source || 'blog-newsletter',
    ip: payload.ip || '',
    userAgent: payload.userAgent || '',
  };

  if (isDatabaseReady()) {
    try {
      const existing = await Subscriber.findOne({ email }).lean();
      if (existing) return { ...existing, duplicate: true };

      const document = await Subscriber.create(record);
      return { ...document.toObject(), duplicate: false };
    } catch (error) {
      if (error.code === 11000) {
        return { ...record, duplicate: true };
      }
      console.warn('[db] Subscriber save failed, using JSON fallback:', error.message);
    }
  }

  return enqueueWrite(subscribersFile, async () => {
    const items = await readJson(subscribersFile, []);
    const existing = items.find((item) => item.email === email);
    if (existing) return { ...existing, duplicate: true };

    const saved = {
      ...record,
      _id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    items.unshift(saved);
    await writeJson(subscribersFile, items);
    return { ...saved, duplicate: false };
  });
}

export async function ensureStorageFiles() {
  await ensureDataDir();
  const contacts = await readJson(contactsFile, null);
  if (contacts === null) await writeJson(contactsFile, []);
  const consultations = await readJson(consultationsFile, null);
  if (consultations === null) await writeJson(consultationsFile, []);
  const subscribers = await readJson(subscribersFile, null);
  if (subscribers === null) await writeJson(subscribersFile, []);
}
