import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Plus, X, CalendarDays, Clock3, BookOpen, Languages } from 'lucide-react';
import { CATEGORIES, LANGUAGES } from '../data/initialLessons';

const IMAGE_BY_CATEGORY = {
  'Грамматика': './images/lesson-notes.jpg',
  'Лексика': './images/lesson-airport.jpg',
  'Аудирование': './images/lesson-listening.jpg',
  'Чтение': './images/lesson-reading.jpg',
  'Разговорная практика': './images/lesson-conversation.jpg',
};

export default function AddLessonButton({ onAddLesson, selectedDate, defaultLanguage = 'Английский' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Грамматика');
  const [language, setLanguage] = useState(defaultLanguage === 'Все языки' ? 'Английский' : defaultLanguage);
  const [date, setDate] = useState(selectedDate);
  const [time, setTime] = useState('16:00');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDate(selectedDate);
      setLanguage(defaultLanguage === 'Все языки' ? 'Английский' : defaultLanguage);
      setError('');
    }
  }, [isOpen, selectedDate, defaultLanguage]);

  function closeModal() {
    setIsOpen(false);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError('Укажи название занятия.');
      return;
    }
    onAddLesson({
      id: `lesson-${Date.now()}`,
      title: title.trim(),
      subtitle: 'Новый урок',
      category,
      language,
      date,
      time,
      duration: 30,
      level: 'Новый',
      image: IMAGE_BY_CATEGORY[category] ?? './images/lesson-notes.jpg',
      description: 'Новое занятие добавлено в твой план. Подготовь материалы и приступай к обучению!',
    });
    setTitle('');
    closeModal();
  }

  return (
    <>
      <button type="button" className="primary-button add-lesson-trigger" onClick={() => setIsOpen(true)}>
        <Plus size={18} /> <span>Начать урок</span>
      </button>

      {isOpen && createPortal((
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeModal()}>
          <section className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="add-lesson-title">
            <div className="modal-header">
              <div><span className="modal-eyebrow">ТВОЙ ПЛАН ОБУЧЕНИЯ</span><h2 id="add-lesson-title">Добавить занятие</h2><p>Запланируй следующий шаг к своей цели.</p></div>
              <button type="button" className="icon-button modal-close" onClick={closeModal} aria-label="Закрыть окно"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="lesson-form">
              <label className="form-field full-field"><span>Название занятия</span><div className="input-with-icon"><BookOpen size={17} /><input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Например, Фразовые глаголы" maxLength={70} required /></div></label>
              <label className="form-field"><span>Категория</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{CATEGORIES.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="form-field"><span>Язык</span><div className="input-with-icon"><Languages size={17} /><select value={language} onChange={(event) => setLanguage(event.target.value)}>{LANGUAGES.filter((item) => item.value !== 'Все языки').map((item) => <option key={item.value} value={item.value}>{item.flag} {item.value}</option>)}</select></div></label>
              <label className="form-field"><span>Дата</span><div className="input-with-icon"><CalendarDays size={17} /><input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></div></label>
              <label className="form-field"><span>Время</span><div className="input-with-icon"><Clock3 size={17} /><input type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></div></label>
              {error && <p className="form-error full-field">{error}</p>}
              <div className="modal-actions full-field"><button type="button" className="secondary-button" onClick={closeModal}>Отмена</button><button type="submit" className="primary-button"><Plus size={17} /> Добавить занятие</button></div>
            </form>
          </section>
        </div>
      ), document.body)}
    </>
  );
}
