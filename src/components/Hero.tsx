import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  return <section id="home" className="hero">
    <div className="hero-copy">
      <div className="hero-status"><span className="status-dot" /> OPEN TO OPPORTUNITIES · AGARTALA, INDIA</div>
      <h1>Thoughtful code.<br /><span>Useful products.</span></h1>
      <p className="hero-role">Computer science student &amp; full-stack developer.</p>
      <p className="hero-description">I turn complex ideas into clear, dependable web experiences — from the first interface to the systems behind it.</p>
      <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={14} /></a></div>
      <div className="social-links"><a href="https://github.com/Sachin-8125" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><a href="https://www.linkedin.com/in/sachin-kumar-486430341/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a></div>
    </div>
    <div className="hero-art" aria-label="Abstract code composition">
      <div className="orbit" /><div className="orbit orbit-two" />
      <div className="art-card"><div className="art-top"><span className="art-dots"><i /><i /><i /></span><span>BUILD / ITERATE / SHIP</span><span>01 — 04</span></div><div className="art-content"><div className="art-label">A little about how I work</div><div className="art-title">Ideas into<br /><em>real things.</em></div><div className="code-line"><span>01</span><b>const</b> craft = <i>curiosity</i>;</div><div className="code-line"><span>02</span><b>const</b> build = <i>intent</i>;</div><div className="code-line"><span>03</span><b>return</b> meaningfulWork;</div></div><div className="art-footer"><span>REACT · TYPESCRIPT · NODE</span><span>✳</span></div></div>
      <div className="art-stamp">CURIOUS<br />BY NATURE<br /><strong>✳</strong></div>
    </div>
    <div className="hero-index"><span>01</span> — PORTFOLIO / 2026</div>
  </section>;
}
