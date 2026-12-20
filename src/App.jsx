import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bell, ChevronDown, Clock3, Flame, Star, Trophy, BookOpen,
  ArrowUpRight, Search, X, Play, CalendarDays, CheckCircle2,
  Sparkles, Target, Coffee, Volume2, NotebookPen,
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import CategoryTabs from './components/CategoryTabs';
import AddLessonButton from './components/AddLessonButton';
import Calendar from './components/Calendar';
import LessonCard from './components/LessonCard';
import SkillProgress from './components/SkillProgress';
import { CATEGORIES, INITIAL_LESSONS, SKILLS } from './data/initialLessons';
import './styles.css';

const STORAGE_KEY = 'lingualearn-lessons-v2';
function StatCard({ icon: Icon, tone, value, label, footnote, progress }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={20} strokeWidth={2.1} /></div>
      <div className="stat-content"><strong>{value}</strong><span>{label}</span>{footnote && <small>{footnote}</small>}{progress !== undefined && <div className="stat-progress"><span style={{ width: `${progress}%` }} /></div>}</div>
    </article>
  );
}

function AchievementCard() {
  return (
    <section className="surface-card achievement-card">
      <div className="card-heading">
        <div className="heading-icon orange-icon"><Trophy size={18} /></div>
        <div><h3>Мои достижения</h3><p>Ты отлично справляешься!</p></div>
        <button type="button" className="text-link" onClick={() => document.getElementById('goals')?.scrollIntoView({ behavior: 'smooth' })}>Все</button>
      </div>
      <div className="achievement-list">
        <div className="achievement-item"><span className="achievement-bubble fire"><Flame size={21} fill="currentColor" /></span><strong>7 дней</strong><small>подряд</small></div>
        <div className="achievement-item"><span className="achievement-bubble book"><BookOpen size={21} /></span><strong>10 уроков</strong><small>завершено</small></div>
        <div className="achievement-item"><span className="achievement-bubble star"><Star size={21} fill="currentColor" /></span><strong>850</strong><small>баллов</small></div>
      </div>
    </section>
  );
}

function LessonPreviewModal({ lesson, onClose, onStart }) {
  if (!lesson) return null;
  return createPortal((
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="lesson-modal preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-title">
        <div className="preview-image"><img src={lesson.image} alt="" /><span className="preview-category">{lesson.category}</span><button type="button" className="preview-close" onClick={onClose} aria-label="Закрыть"><X size={20} /></button></div>
        <div className="preview-content"><span className="modal-eyebrow">{lesson.language.toUpperCase()} · {lesson.level.toUpperCase()}</span><h2 id="preview-title">{lesson.title}</h2><p>{lesson.description}</p>
          <div className="preview-meta"><span><Clock3 size={16} /> {lesson.duration} минут</span><span><CalendarDays size={16} /> {new Date(`${lesson.date}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</span></div>
          <button type="button" className="primary-button preview-start" onClick={() => onStart(lesson)}><Play size={17} fill="currentColor" /> Начать занятие</button>
        </div>
      </section>
    </div>
  ), document.body);
}

function Toast({ message, onClose }) {
  if (!message) return null;
  return <div className="toast-message" role="status"><CheckCircle2 size={18} /><span>{message}</span><button type="button" onClick={onClose} aria-label="Закрыть уведомление"><X size={15} /></button></div>;
}

function PracticePanel() {
  const practice = [
    { icon: Volume2, title: 'Аудирование', text: 'Послушай короткий диалог', tone: 'lavender' },
    { icon: Coffee, title: 'Разговорная практика', text: 'Поговори на бытовые темы', tone: 'peach' },
    { icon: NotebookPen, title: 'Карточки слов', text: 'Повтори 10 новых выражений', tone: 'mint' },
  ];
  return (
    <section className="lower-section" id="practice">
      <div className="section-heading"><div><span className="section-kicker">ПРАКТИКА КАЖДЫЙ ДЕНЬ</span><h2>Прокачай свои навыки</h2><p>Короткие упражнения помогают закрепить материал.</p></div><span className="section-icon"><Sparkles size={20} /></span></div>
      <div className="practice-grid">{practice.map(({ icon: Icon, title, text, tone }) => <button className="practice-card" type="button" key={title}><span className={`practice-icon ${tone}`}><Icon size={20} /></span><span className="practice-copy"><strong>{title}</strong><small>{text}</small></span><ArrowUpRight size={17} className="practice-arrow" /></button>)}</div>
    </section>
  );
}

function VocabularyPanel({ selectedLanguage }) {
  const groups = [
    { language: 'Английский', flag: '🇬🇧', words: [
      ['destination', 'место назначения', 'Our next destination is Rome.', 'Существительное'],
      ['to figure out', 'разобраться, понять', 'I need to figure out this rule.', 'Фразовый глагол'],
      ['convenient', 'удобный', 'Is this time convenient for you?', 'Прилагательное'],
    ]},
    { language: 'Итальянский', flag: '🇮🇹', words: [
      [' buongiorno', 'доброе утро / день', 'Buongiorno, come stai?', 'Приветствие'],
      ['il biglietto', 'билет', 'Vorrei un biglietto, per favore.', 'Существительное'],
      ['dov’è', 'где находится', 'Dov’è la stazione?', 'Вопросительное слово'],
    ]},
    { language: 'Французский', flag: '🇫🇷', words: [
      ['bonjour', 'здравствуйте', 'Bonjour, enchanté !', 'Приветствие'],
      ['la gare', 'вокзал', 'La gare est près du centre.', 'Существительное'],
      ['tout à fait', 'совершенно верно', 'Oui, tout à fait.', 'Выражение'],
    ]},
    { language: 'Немецкий', flag: '🇩🇪', words: [
      ['die Umgebung', 'окрестности', 'Die Umgebung ist sehr schön.', 'Существительное'],
      ['sich erinnern', 'вспоминать', 'Ich erinnere mich daran.', 'Глагол'],
      ['auf jeden Fall', 'в любом случае', 'Auf jeden Fall komme ich mit.', 'Выражение'],
    ]},
  ];
  const visibleGroups = selectedLanguage === 'Все языки'
    ? groups
    : groups.filter((group) => group.language === selectedLanguage);
  return (
    <section className="lower-section dictionary-section" id="dictionary">
      <div className="section-heading"><div><span className="section-kicker">ТВОЙ СЛОВАРЬ</span><h2>Слова на повторение</h2><p>{selectedLanguage === 'Все языки' ? 'Повторяй слова из всех четырёх языков.' : visibleGroups.length ? `Три полезных слова на языке: ${selectedLanguage}.` : 'Для этого языка пока нет слов для повторения.'}</p></div><span className="section-icon"><BookOpen size={20} /></span></div>
      {visibleGroups.length ? <div className="vocabulary-groups">{visibleGroups.map((group) => (
        <div className="vocabulary-language-row" key={group.language}>
          <div className="vocabulary-language-title"><span>{group.flag}</span><strong>{group.language}</strong></div>
          <div className="vocabulary-list">{group.words.map(([word, translation, example, tag]) => <article className="vocabulary-item" key={word}><div className="vocab-main"><strong>{word.trim()}</strong><span>{translation}</span></div><p>{example}</p><small>{tag}</small></article>)}</div>
        </div>
      ))}</div> : <div className="vocabulary-empty">Иван пока не изучает испанский язык. Здесь появятся слова, когда он добавит этот курс.</div>}
    </section>
  );
}

function GoalsPanel() {
  return (
    <section className="surface-card goals-card" id="goals">
      <div className="card-heading"><div className="heading-icon coral-icon"><Target size={18} /></div><div><h3>Цель на неделю</h3><p>Осталось совсем немного</p></div></div>
      <div className="goal-number-line"><strong>4 из 5 уроков</strong><span>80%</span></div>
      <div className="goal-track"><span style={{ width: '80%' }} /></div>
      <div className="goal-footer"><span><Flame size={15} /> 7 дней подряд</span><span>Ещё один урок до цели</span></div>
    </section>
  );
}

function SettingsPanel() {
  return (
    <section className="surface-card settings-card" id="settings">
      <div className="card-heading"><div className="heading-icon violet-icon"><Sparkles size={18} /></div><div><h3>Твой учебный профиль</h3><p>Настройки отображения</p></div></div>
      <div className="settings-row"><span>Основной язык</span><strong>Русский</strong></div>
      <div className="settings-row"><span>Напоминания</span><strong className="setting-on">Включены</strong></div>
    </section>
  );
}

export default function App() {
  const [lessons, setLessons] = useState(INITIAL_LESSONS);
  const [dataReady, setDataReady] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('Английский');
  const [activeCategory, setActiveCategory] = useState('Все уроки');
  const [selectedDate, setSelectedDate] = useState('2026-12-20');
  const [activeNav, setActiveNav] = useState('Главная');
  const [favorites, setFavorites] = useState(['lesson-3']);
  const [openedLesson, setOpenedLesson] = useState(null);
  const [toast, setToast] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Load saved lessons once, then keep the user's changes between visits.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setLessons(parsed);
      }
    } catch (error) {
      console.warn('Не удалось прочитать сохранённые занятия:', error);
    } finally {
      setDataReady(true);
    }
  }, []);

  useEffect(() => {
    if (!dataReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
    } catch (error) {
      console.warn('Не удалось сохранить занятия:', error);
    }
  }, [lessons, dataReady]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const languageLessons = useMemo(() => lessons.filter((lesson) => selectedLanguage === 'Все языки' || lesson.language === selectedLanguage), [lessons, selectedLanguage]);
  const filteredLessons = useMemo(() => languageLessons.filter((lesson) => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ru-RU');
    const matchesText = !normalizedQuery || [lesson.title, lesson.subtitle, lesson.category, lesson.language].some((value) => value.toLocaleLowerCase('ru-RU').includes(normalizedQuery));
    const matchesCategory = activeCategory === 'Все уроки' || lesson.category === activeCategory;
    return matchesText && matchesCategory;
  }), [languageLessons, searchQuery, activeCategory]);
  const categoryCounts = useMemo(() => Object.fromEntries(CATEGORIES.map((category) => [category, category === 'Все уроки' ? languageLessons.length : languageLessons.filter((lesson) => lesson.category === category).length])), [languageLessons]);
  function navigate(label, target) {
    setActiveNav(label);
    const section = document.getElementById(target);
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function addLesson(newLesson) {
    setLessons((current) => [newLesson, ...current]);
    setSelectedDate(newLesson.date);
    setSelectedLanguage(newLesson.language);
    setActiveCategory('Все уроки');
    setSearchQuery('');
    setToast(`Занятие «${newLesson.title}» добавлено в расписание`);
  }

  function toggleFavorite(lessonId) {
    setFavorites((current) => current.includes(lessonId) ? current.filter((id) => id !== lessonId) : [...current, lessonId]);
  }

  function startLesson(lesson) {
    setOpenedLesson(null);
    setToast(`Урок «${lesson.title}» готов к началу`);
  }

  function resetFilters() {
    setSearchQuery('');
    setActiveCategory('Все уроки');
    setSelectedLanguage('Все языки');
  }

  return (
    <div className="app-shell">
      <Sidebar activeItem={activeNav} onNavigate={navigate} />
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-mobile-brand"><span className="brand-mark"><BookOpen size={20} /></span><strong>LinguaLearn</strong></div>
          <SearchBar value={searchQuery} onChange={setSearchQuery} language={selectedLanguage} onLanguageChange={(value) => { setSelectedLanguage(value); setActiveCategory('Все уроки'); }} />
          <div className="topbar-actions">
            <div className="notification-wrap">
              <button type="button" className={`icon-button notification-button ${notificationsOpen ? 'pressed' : ''}`} onClick={() => setNotificationsOpen((open) => !open)} aria-label="Уведомления"><Bell size={19} /><i /></button>
              {notificationsOpen && <div className="notification-popover"><strong>Уведомления</strong><p><span className="notification-dot" /> Сегодня в 14:30 — разговорная практика.</p><p><span className="notification-dot violet-dot" /> До недельной цели остался один урок.</p></div>}
            </div>
            <AddLessonButton onAddLesson={addLesson} selectedDate={selectedDate} defaultLanguage={selectedLanguage} />
            <button type="button" className="profile-menu" onClick={() => navigate('Настройки', 'settings')}><span className="avatar">ИП</span><span className="profile-copy"><strong>Иван Петров</strong><small>Студент</small></span><ChevronDown size={15} /></button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row" id="overview">
            <div><span className="welcome-eyebrow"><Sparkles size={14} /> ТВОЁ ПРОСТРАНСТВО ДЛЯ РОСТА</span><h1>С возвращением, Иван! <span className="wave">✦</span></h1><p>Продолжай в своём ритме — каждый день приближает тебя к свободному общению.</p></div>
            <div className="weekly-streak"><div className="streak-icon"><Flame size={22} fill="currentColor" /></div><div><strong>7 дней подряд</strong><small>Не прерывай серию!</small></div></div>
          </section>

          <div className="dashboard-grid">
            <div className="primary-column">
              <section className="stats-grid" id="stats-row" aria-label="Статистика обучения">
                <StatCard icon={BookOpen} tone="mint" value="24" label="Пройдено уроков" footnote="из 50 запланированных" progress={48} />
                <StatCard icon={Flame} tone="coral" value="12" label="Дней подряд" footnote="Твоя серия занятий" />
                <StatCard icon={Clock3} tone="blue" value="3 ч 20 мин" label="Время обучения" footnote="На этой неделе" />
                <StatCard icon={Star} tone="gold" value="850" label="Получено баллов" footnote="Отличный результат!" />
              </section>

              <section className="courses-strip" id="courses">
                <div className="subsection-heading"><div><span className="section-kicker">ТВОИ НАПРАВЛЕНИЯ</span><h2>Языки в обучении</h2></div><button type="button" className="text-link" onClick={() => { setSelectedLanguage('Все языки'); navigate('Мои курсы', 'courses'); }}>Все языки <ArrowUpRight size={15} /></button></div>
                <div className="language-cards">
                  {[{ label: 'Английский', flag: '🇬🇧', level: 'A2 · Средний', value: 68, color: 'mint' }, { label: 'Итальянский', flag: '🇮🇹', level: 'A1 · Начальный', value: 34, color: 'violet' }, { label: 'Французский', flag: '🇫🇷', level: 'A1 · Начальный', value: 22, color: 'blue' }, { label: 'Немецкий', flag: '🇩🇪', level: 'A2 · Средний', value: 46, color: 'orange' }].map((language) => <button type="button" className={`language-card ${selectedLanguage === language.label ? 'selected' : ''}`} key={language.label} onClick={() => { setSelectedLanguage(language.label); setActiveCategory('Все уроки'); }}><span className="language-card-flag">{language.flag}</span><span className="language-card-text"><strong>{language.label}</strong><small>{language.level}</small><span className="language-progress"><i className={language.color} style={{ width: `${language.value}%` }} /></span></span><span className="language-percent">{language.value}%</span></button>)}
                </div>
              </section>

              <section className="lessons-section" id="lessons">
                <div className="section-heading lessons-heading"><div><span className="section-kicker">ПОДБОРКА ДЛЯ ТЕБЯ</span><h2>Рекомендуемые уроки</h2><p>Выбирай тему и учись в удобном темпе.</p></div><span className="lessons-total"><strong>{filteredLessons.length}</strong> уроков</span></div>
                <CategoryTabs categories={CATEGORIES} activeCategory={activeCategory} onCategoryChange={setActiveCategory} counts={categoryCounts} />
                {filteredLessons.length ? (
                  <div className="lesson-grid">{filteredLessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} onOpen={setOpenedLesson} isFavorite={favorites.includes(lesson.id)} onToggleFavorite={toggleFavorite} />)}</div>
                ) : (
                  <div className="empty-results"><div className="empty-search-icon"><Search size={25} /></div><h3>Ничего не нашлось</h3><p>Попробуй изменить запрос или выбрать другую категорию.</p><button type="button" className="secondary-button" onClick={resetFilters}>Сбросить фильтры</button></div>
                )}
                <div className="lesson-footnote"><span><CheckCircle2 size={15} /> Уроки подобраны с учётом твоего уровня</span><span>Всего в расписании: {lessons.length}</span></div>
              </section>

              <PracticePanel />
              <VocabularyPanel selectedLanguage={selectedLanguage} />
            </div>

            <aside className="right-column">
              <div className="overall-progress surface-card">
                <div className="card-heading"><div className="heading-icon violet-icon"><BarChart3Fallback /></div><div><h3>Общий прогресс</h3><p>Твой путь к свободной речи</p></div></div>
                <div className="overall-progress-main"><div className="progress-ring" style={{ '--progress': '72%' }}><div><strong>72%</strong><small>всего</small></div></div><div className="progress-summary"><strong>18 из 25</strong><span>уроков завершено</span><div className="summary-gain"><ArrowUpRight size={15} /> +8% за неделю</div></div></div>
                <div className="progress-bottom"><span>До следующего уровня</span><strong>7 уроков</strong></div>
              </div>

              <Calendar lessons={lessons} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
              <SkillProgress skills={SKILLS} />
              <AchievementCard />
              <GoalsPanel />
              <SettingsPanel />
            </aside>
          </div>

          <footer className="app-footer">
            <div className="footer-brand"><span className="brand-mark"><BookOpen size={19} /></span><strong>LinguaLearn</strong><small>Учись сегодня — говори свободно завтра.</small></div>
            <div className="footer-links"><a href="#overview">Главная</a><a href="#courses">Мои курсы</a><a href="#lessons">Уроки</a><a href="#practice">Практика</a></div>
            <div className="footer-note">Сделано с заботой о твоём обучении <span>✦</span></div>
          </footer>
        </div>
      </main>
      <LessonPreviewModal lesson={openedLesson} onClose={() => setOpenedLesson(null)} onStart={startLesson} />
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}

function BarChart3Fallback() {
  return <span className="tiny-bar-icon"><i /><i /><i /></span>;
}
