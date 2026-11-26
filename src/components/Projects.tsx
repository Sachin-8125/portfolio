import { ArrowUpRight, Github } from 'lucide-react';

const projects = [
  { title: 'Google Gemini Clone', description: 'An AI chat experience inspired by Gemini, built to help people explore ideas and get useful answers.', tech: ['React', 'Node.js', 'HTML', 'CSS'], github: 'https://github.com/Sachin-8125/Gemini-Clone', live: 'https://sachin-8125.github.io/Gemini-Clone/', cover: 'gemini' },
  { title: 'Credit Score Platform', description: 'A full-stack platform that estimates credit scores from credit history and financial behavior.', tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'], github: 'https://github.com/Sachin-8125/NextScore', live: 'https://next-score-theta.vercel.app/', cover: 'score' },
  { title: 'Fraud Prevention System', description: 'A banking fraud prevention system designed to detect suspicious users and transactions.', tech: ['React', 'TypeScript', 'Supabase', 'Tailwind'], github: 'https://github.com/Sachin-8125/TrustNet', live: 'https://trust-net-six.vercel.app/', cover: 'trust' },
  { title: 'Project Lighthouse', description: 'An early-warning system that uses academic data and self-reported wellbeing to identify students who may need support.', tech: ['React.js', 'Express.js', 'Neon DB', 'Tailwind'], github: 'https://github.com/Sachin-8125/Project-Lighthouse', live: 'https://project-lighthouse-zeta.vercel.app/', cover: 'lighthouse' },
  { title: 'Medicine Comparison App', description: 'A practical way to compare medicine prices and availability across pharmacies.', tech: ['React', 'API integration', 'Tailwind', 'JavaScript'], github: 'https://github.com/Sachin-8125/MediCompare', live: 'https://medi-compare-steel.vercel.app/', cover: 'medicine' },
  { title: 'Skills-Gap Analyzer', description: 'A full-stack tool that helps people spot skill gaps and find a personalized learning path.', tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'], github: 'https://github.com/Sachin-8125/Skills-Gap-Analyzer', live: 'https://skills-gap-analyzer-omega.vercel.app/', cover: 'skills' },
];

function ProjectCover({ type }: { type: string }) {
  return <div className={`project-cover cover-${type}`} aria-hidden="true"><div className="cover-window"><div className="cover-bar"><i /><i /><i /></div><div className="cover-ui"><div className="cover-sidebar" /><div className="cover-panel"><div className="cover-heading" /><div className="cover-sub" /><div className="cover-sub" /><div className="cover-blocks"><i /><i /><i /></div></div></div></div></div>;
}

export default function Projects() {
  return <section id="projects" className="projects-section"><div className="section-wrap">
    <div className="projects-head"><div><div className="eyebrow">Selected work / 04</div><h2 className="section-heading">Ideas, made tangible.</h2><p className="section-intro">A few products and experiments I’ve enjoyed building.</p></div><div className="project-count">06 PROJECTS · 2023—26</div></div>
    <div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.title}>
      <ProjectCover type={project.cover} />
      <div className="project-meta"><span className="project-number">PROJECT / 0{index + 1}</span><div className="project-links"><a aria-label={`${project.title} source code`} href={project.github} target="_blank" rel="noreferrer"><Github size={17} /></a><a aria-label={`${project.title} live site`} href={project.live} target="_blank" rel="noreferrer"><ArrowUpRight size={18} /></a></div></div>
      <h3 className="project-title">{project.title}</h3><p className="project-description">{project.description}</p>
      <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
    </article>)}</div>
  </div></section>;
}
