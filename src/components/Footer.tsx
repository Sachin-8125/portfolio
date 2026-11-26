import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} Sachin Kumar</span><span className="footer-note">DESIGNED WITH INTENTION · BUILT WITH REACT</span><div className="footer-social"><a href="https://github.com/Sachin-8125" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={15} /></a><a href="https://www.linkedin.com/in/sachin-kumar-486430341/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15} /></a></div></footer>;
}
