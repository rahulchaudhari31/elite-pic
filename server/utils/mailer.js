import nodemailer from 'nodemailer';
import env from '../config/env.js';

let transporter = null;
let transporterChecked = false;

function getTransporter() {
  if (transporterChecked) return transporter;
  transporterChecked = true;

  if (!env.smtp.host) {
    return null;
  }

  const options = {
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
  };

  if (env.smtp.user) {
    options.auth = { user: env.smtp.user, pass: env.smtp.pass };
  }

  transporter = nodemailer.createTransport(options);
  return transporter;
}

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export async function sendMailSafe({ to, subject, html, text, replyTo }) {
  const mailer = getTransporter();

  if (!mailer) {
    console.info('[mail] SMTP not configured. Email skipped:', subject);
    return { skipped: true, reason: 'SMTP not configured' };
  }

  try {
    const info = await mailer.sendMail({
      from: env.mailFrom,
      to,
      subject,
      html,
      text,
      replyTo,
    });
    return { skipped: false, id: info.messageId };
  } catch (error) {
    console.error('[mail] Failed to send email:', error.message);
    return { skipped: false, error: error.message };
  }
}

function shell(title, rows) {
  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;font-weight:700;color:#0a3a7a;vertical-align:top">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;color:#243b53">${escapeHtml(value || '—')}</td></tr>`
    )
    .join('');

  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e3eaf3;border-radius:12px;overflow:hidden">
      <div style="background:#0a3a7a;color:#fff;padding:20px 24px">
        <h1 style="margin:0;font-size:20px">${escapeHtml(title)}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse">${body}</table>
      <div style="padding:16px 24px;background:#f5f8fc;color:#6b7a90;font-size:12px">
        Sent automatically by the ElitePic website.
      </div>
    </div>`;
}

export async function sendContactNotification(submission) {
  const html = shell('New contact enquiry', [
    ['Reference', submission.reference],
    ['Name', submission.name],
    ['Email', submission.email],
    ['Phone', submission.phone],
    ['Service', submission.service],
    ['Heard from', submission.heardFrom],
    ['Message', submission.message],
  ]);

  return sendMailSafe({
    to: env.contactToEmail,
    replyTo: submission.email,
    subject: `New enquiry — ${submission.service} (${submission.reference})`,
    html,
    text: `New contact enquiry\n\nReference: ${submission.reference}\nName: ${submission.name}\nEmail: ${submission.email}\nPhone: ${submission.phone || '—'}\nService: ${submission.service}\n\n${submission.message}`,
  });
}

export async function sendContactAcknowledgement(submission) {
  const html = shell('We have received your enquiry', [
    ['Reference', submission.reference],
    ['Name', submission.name],
    ['Service', submission.service],
    ['Next step', 'A member of our team will contact you within one working day.'],
  ]);

  return sendMailSafe({
    to: submission.email,
    replyTo: env.contactToEmail,
    subject: 'ElitePic — we have received your enquiry',
    html,
    text: `Hello ${submission.name},\n\nThank you for contacting ElitePic. Your reference is ${submission.reference}. A member of our team will contact you within one working day.`,
  });
}

export async function sendConsultationNotification(consultation) {
  const html = shell('New consultation request', [
    ['Reference', consultation.reference],
    ['Name', consultation.name],
    ['Email', consultation.email],
    ['Phone', consultation.phone],
    ['Visa type', consultation.visaType],
    [
      'Preferred date',
      consultation.preferredDate
        ? new Date(consultation.preferredDate).toLocaleDateString('en-GB')
        : '—',
    ],
    ['Notes', consultation.message],
  ]);

  return sendMailSafe({
    to: env.contactToEmail,
    replyTo: consultation.email,
    subject: `Consultation request — ${consultation.visaType} (${consultation.reference})`,
    html,
    text: `New consultation request\n\nReference: ${consultation.reference}\nName: ${consultation.name}\nEmail: ${consultation.email}\nPhone: ${consultation.phone}\nVisa type: ${consultation.visaType}\nPreferred date: ${consultation.preferredDate}\n\n${consultation.message || ''}`,
  });
}

export async function sendConsultationAcknowledgement(consultation) {
  const html = shell('Your consultation request is in', [
    ['Reference', consultation.reference],
    ['Name', consultation.name],
    ['Visa type', consultation.visaType],
    [
      'Preferred date',
      consultation.preferredDate
        ? new Date(consultation.preferredDate).toLocaleDateString('en-GB')
        : '—',
    ],
    ['Next step', 'We will confirm a suitable appointment time with you.'],
  ]);

  return sendMailSafe({
    to: consultation.email,
    replyTo: env.contactToEmail,
    subject: 'ElitePic — consultation request received',
    html,
    text: `Hello ${consultation.name},\n\nThank you for requesting a consultation. Your reference is ${consultation.reference}. We will be in touch to confirm your appointment.`,
  });
}
