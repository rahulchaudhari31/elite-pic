import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';

import Home from './pages/home/index.jsx';
import About from './pages/about/index.jsx';
import BritishCitizenship from './pages/british-citizenship/index.jsx';
import ILR from './pages/ilr/index.jsx';
import InnovatorFounder from './pages/innovator-founder/index.jsx';
import PartnerFamily from './pages/partner-family/index.jsx';
import VisitVisa from './pages/visit-visa/index.jsx';
import CertificateOfSponsorship from './pages/certificate-of-sponsorship/index.jsx';
import ComplianceConsultancy from './pages/compliance-consultancy/index.jsx';
import ComplianceReview from './pages/compliance-review/index.jsx';
import Training from './pages/training/index.jsx';
import Blog from './pages/blog/index.jsx';
import BlogPost from './pages/blog-post/index.jsx';
import FAQ from './pages/faq/index.jsx';
import Contact from './pages/contact/index.jsx';
import ComponentsDemo from './pages/components/ComponentsDemo.jsx';
import ComponentsIndex from './pages/components/ComponentsIndex.jsx';
import ComponentPage from './pages/components/ComponentPage.jsx';
import PageComponentsIndex from './pages/components/PageComponentsIndex.jsx';
import PageComponentsPage from './pages/components/PageComponentsPage.jsx';
import NotFound from './pages/not-found/index.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/immigration/british-citizenship" element={<BritishCitizenship />} />
        <Route path="/immigration/ilr" element={<ILR />} />
        <Route path="/immigration/innovator-founder" element={<InnovatorFounder />} />
        <Route path="/immigration/partner-family" element={<PartnerFamily />} />
        <Route path="/immigration/visit-visa" element={<VisitVisa />} />
        <Route path="/sponsor-licence/certificate-of-sponsorship" element={<CertificateOfSponsorship />} />
        <Route path="/sponsor-licence/compliance-and-consultancy" element={<ComplianceConsultancy />} />
        <Route path="/sponsor-licence/compliance-review" element={<ComplianceReview />} />
        <Route path="/sponsor-licence/training" element={<Training />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/components" element={<ComponentsIndex />} />
        <Route path="/components/:slug" element={<ComponentPage />} />
        <Route path="/page-components" element={<PageComponentsIndex />} />
        <Route path="/page-components/:pageSlug" element={<PageComponentsPage />} />
        <Route path="/components-demo" element={<ComponentsDemo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

