import * as React from 'react';
import './ResendHome.css';
import NavigationAndHero from '../sections/navigation-and-hero/App.jsx';
import '../sections/navigation-and-hero/style.css';
import CustomerLogos from '../sections/customer-logos/App.jsx';
import '../sections/customer-logos/style.css';
import IntegrateTonight from '../sections/integrate-tonight/App.jsx';
import '../sections/integrate-tonight/style.css';
import DeveloperExperience from '../sections/developer-experience/App.jsx';
import '../sections/developer-experience/style.css';
import EmailEditor from '../sections/email-editor/App.jsx';
import '../sections/email-editor/style.css';
import ContactManagementAnd from '../sections/contact-management-and/App.jsx';
import '../sections/contact-management-and/style.css';
import DevelopEmailsUsingReact from '../sections/develop-emails-using-react/App.jsx';
import '../sections/develop-emails-using-react/style.css';
import EmailDeliverability from '../sections/email-deliverability/App.jsx';
import '../sections/email-deliverability/style.css';
import VercelTestimonial from '../sections/vercel-testimonial/App.jsx';
import '../sections/vercel-testimonial/style.css';
import EverythingInYourControl from '../sections/everything-in-your-control/App.jsx';
import '../sections/everything-in-your-control/style.css';
import CustomerTestimonials from '../sections/customer-testimonials/App.jsx';
import '../sections/customer-testimonials/style.css';
import ClosingCallToAction from '../sections/closing-call-to-action/App.jsx';
import '../sections/closing-call-to-action/style.css';
import Footer from '../sections/footer/App.jsx';
import '../sections/footer/style.css';

export default function ResendHome() {
  return (
    <div className="resend-home">
      <div className="navigation-and-hero-root"><NavigationAndHero /></div>
      <div className="customer-logos-root"><CustomerLogos /></div>
      <div className="integrate-tonight-root"><IntegrateTonight /></div>
      <div className="developer-experience-root"><DeveloperExperience /></div>
      <div className="email-editor-root"><EmailEditor /></div>
      <div className="contact-management-and-root"><ContactManagementAnd /></div>
      <div className="develop-emails-using-react-root"><DevelopEmailsUsingReact /></div>
      <div className="email-deliverability-root"><EmailDeliverability /></div>
      <div className="vercel-testimonial-root"><VercelTestimonial /></div>
      <div className="everything-in-your-control-root"><EverythingInYourControl /></div>
      <div className="customer-testimonials-root"><CustomerTestimonials /></div>
      <div className="closing-call-to-action-root"><ClosingCallToAction /></div>
      <div className="footer-root"><Footer /></div>
    </div>
  );
}
