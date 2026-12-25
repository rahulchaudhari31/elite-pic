import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import BritishCitizenship from './pages/BritishCitizenship.jsx';
import ILR from './pages/ILR.jsx';
import InnovatorFounder from './pages/InnovatorFounder.jsx';
import PartnerFamily from './pages/PartnerFamily.jsx';
import VisitVisa from './pages/VisitVisa.jsx';
import CertificateOfSponsorship from './pages/CertificateOfSponsorship.jsx';
import ComplianceConsultancy from './pages/ComplianceConsultancy.jsx';
import ComplianceReview from './pages/ComplianceReview.jsx';
import Training from './pages/Training.jsx';
import Blog from './pages/Blog.jsx';
import FAQ from './pages/FAQ.jsx';
import Contact from './pages/Contact.jsx';
import ComponentsDemo from './pages/ComponentsDemo.jsx';
import NotFound from './pages/NotFound.jsx';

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
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/components-demo" element={<ComponentsDemo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
