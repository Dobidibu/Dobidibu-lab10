import { BookOpen, Headphones, MessageCircle, NotebookPen, SpellCheck } from 'lucide-react';

const ICONS = {
  book: BookOpen,
  words: SpellCheck,
  headphones: Headphones,
  reading: NotebookPen,
  chat: MessageCircle,
};

export default function SkillProgress({ skills }) {
  return (
    <section className="surface-card skills-card" id="statistics">
      <div className="card-heading">
        <div className="heading-icon violet-icon"><SpellCheck size={18} /></div>
        <div><h3>Прогресс по навыкам</h3><p>Твои сильные стороны</p></div>
        <button type="button" className="text-link" onClick={() => document.getElementById('statistics')?.scrollIntoView({ behavior: 'smooth' })}>Все</button>
      </div>
      <div className="skill-list">
        {skills.map((skill) => {
          const Icon = ICONS[skill.icon] ?? BookOpen;
          return (
            <div className="skill-row" key={skill.label}>
              <div className={`skill-icon ${skill.color}`}><Icon size={15} /></div>
              <div className="skill-info"><div className="skill-label-line"><span>{skill.label}</span><strong>{skill.value}%</strong></div><div className="progress-track"><span className={skill.color} style={{ width: `${skill.value}%` }} /></div></div>
            </div>
          );
        })}
      </div>
      <div className="skills-footnote">Продолжай заниматься — каждый урок приближает тебя к цели.</div>
    </section>
  );
}
