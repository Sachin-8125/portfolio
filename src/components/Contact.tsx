import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return <section id="contact" className="contact-section"><div className="section-wrap">
    <div className="eyebrow">Start a conversation / 05</div><h2 className="section-heading">Have something in mind?</h2>
    <div className="contact-grid"><div><p className="contact-copy">I’m looking for new opportunities and interesting problems to solve. If you’d like to collaborate, ask a question, or just say hello, I’d love to hear from you.</p>
      <div className="contact-links"><a className="contact-link" href="mailto:sachin2317080@gmail.com"><span><Mail size={14} /> EMAIL</span><strong>sachin2317080@gmail.com</strong></a><a className="contact-link" href="tel:+916205459275"><span><Phone size={14} /> PHONE</span><strong>+91 6205459275</strong></a><div className="contact-link"><span><MapPin size={14} /> BASED IN</span><strong>Agartala, India</strong></div></div>
    </div><div className="contact-panel"><div className="contact-panel-label">Have a project or opportunity?</div><h3>Let’s make something useful together.</h3><a href="mailto:sachin2317080@gmail.com?subject=Let%E2%80%99s%20work%20together">Write me an email <ArrowUpRight size={17} /></a></div></div>
  </div></section>;
}
