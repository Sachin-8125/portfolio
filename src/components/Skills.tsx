const groups = [
  { title: 'Frontend', skills: ['React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Next.js'] },
  { title: 'Backend', skills: ['Node.js', 'Express', 'REST APIs', 'Authentication', 'Supabase'] },
  { title: 'Data', skills: ['PostgreSQL', 'MongoDB', 'SQL', 'Database design', 'Supabase'] },
  { title: 'Tools & practice', skills: ['Git & GitHub', 'VS Code', 'Vite', 'npm', 'Responsive design'] },
];

export default function Skills() {
  return <section id="skills" className="skills-section"><div className="section-wrap">
    <div className="skills-top"><div><div className="eyebrow">Tools of the trade / 03</div><h2 className="section-heading">A practical toolkit.</h2></div><p className="section-intro">A growing set of technologies I use to make interfaces feel right and applications work well.</p></div>
    <div className="skills-grid">{groups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1} /</span><h3>{group.title}</h3><div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
  </div></section>;
}
