import {
  Home, BookOpen, GraduationCap, Headphones, Languages, BarChart3,
  Target, Settings, LogOut, Sparkles,
} from 'lucide-react';

const MENU = [
  { label: 'Главная', icon: Home, target: 'overview' },
  { label: 'Мои курсы', icon: BookOpen, target: 'courses' },
  { label: 'Уроки', icon: GraduationCap, target: 'lessons' },
  { label: 'Практика', icon: Headphones, target: 'practice' },
  { label: 'Словарь', icon: Languages, target: 'dictionary' },
  { label: 'Статистика', icon: BarChart3, target: 'statistics' },
  { label: 'Цели', icon: Target, target: 'goals' },
  { label: 'Настройки', icon: Settings, target: 'settings' },
];

export default function Sidebar({ activeItem, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={() => onNavigate('Главная', 'overview')}>
        <span className="brand-mark"><BookOpen size={23} strokeWidth={2.2} /></span>
        <span className="brand-copy"><strong>LinguaLearn</strong><small>Изучай языки легко</small></span>
      </a>

      <div className="sidebar-label">МЕНЮ</div>
      <nav className="sidebar-nav" aria-label="Главная навигация">
        {MENU.map(({ label, icon: Icon, target }) => (
          <button
            type="button"
            key={label}
            className={`side-link ${activeItem === label ? 'active' : ''}`}
            onClick={() => onNavigate(label, target)}
            aria-current={activeItem === label ? 'page' : undefined}
          >
            <Icon size={19} strokeWidth={1.9} />
            <span>{label}</span>
            {label === 'Уроки' && <span className="side-count">8</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-promo">
        <div className="promo-spark"><Sparkles size={17} /></div>
        <strong>Маленький шаг каждый день</strong>
        <p>15 минут практики — и ты ближе к своей цели.</p>
        <div className="promo-days"><span>ПН</span><span>ВТ</span><span>СР</span><span>ЧТ</span><span>ПТ</span><span>СБ</span><span>ВС</span></div>
        <div className="promo-dots"><i /><i /><i /><i /><i /><i /><i /></div>
      </div>

      <div className="sidebar-user">
        <div className="avatar avatar-sidebar">ИП</div>
        <div className="sidebar-user-copy"><strong>Иван Петров</strong><small>Студент</small></div>
        <button type="button" className="icon-button sidebar-exit" aria-label="Выйти" title="Выйти"><LogOut size={17} /></button>
      </div>
    </aside>
  );
}
