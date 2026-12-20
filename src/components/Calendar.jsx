import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarCheck2, Clock3 } from 'lucide-react';

const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const pad = (value) => String(value).padStart(2, '0');
const toISO = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

export default function Calendar({ lessons, selectedDate, onSelectDate }) {
  const [viewMonth, setViewMonth] = useState(() => {
    const selected = selectedDate ? new Date(`${selectedDate}T12:00:00`) : new Date(2026, 11, 20);
    return new Date(selected.getFullYear(), selected.getMonth(), 1);
  });

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const monthName = viewMonth.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;

  useEffect(() => {
    if (!selectedDate) return;
    const selected = new Date(`${selectedDate}T12:00:00`);
    setViewMonth((current) => (
      selected.getFullYear() !== current.getFullYear() || selected.getMonth() !== current.getMonth()
        ? new Date(selected.getFullYear(), selected.getMonth(), 1)
        : current
    ));
  }, [selectedDate]);

  const lessonDates = useMemo(() => new Set(lessons.map((lesson) => lesson.date)), [lessons]);
  const selectedLessons = lessons
    .filter((lesson) => lesson.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  function changeMonth(direction) {
    setViewMonth(new Date(year, month + direction, 1));
  }

  return (
    <section className="surface-card calendar-card" id="calendar-panel">
      <div className="card-heading calendar-heading">
        <div className="heading-icon mint-icon"><CalendarCheck2 size={18} /></div>
        <div><h3>Календарь обучения</h3><p>Твой учебный ритм</p></div>
      </div>
      <div className="calendar-month-bar">
        <button type="button" className="calendar-arrow" onClick={() => changeMonth(-1)} aria-label="Предыдущий месяц"><ChevronLeft size={17} /></button>
        <strong>{monthName}</strong>
        <button type="button" className="calendar-arrow" onClick={() => changeMonth(1)} aria-label="Следующий месяц"><ChevronRight size={17} /></button>
      </div>
      <div className="calendar-grid" role="grid" aria-label="Календарь занятий">
        {WEEK_DAYS.map((day) => <span className="calendar-weekday" key={day}>{day}</span>)}
        {Array.from({ length: firstDayOffset }, (_, index) => <span className="calendar-empty" key={`empty-${index}`} />)}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const isoDate = toISO(year, month, day);
          const hasLessons = lessonDates.has(isoDate);
          const isSelected = selectedDate === isoDate;
          return (
            <button
              type="button"
              role="gridcell"
              key={isoDate}
              className={`calendar-day ${isSelected ? 'selected' : ''} ${hasLessons ? 'has-lessons' : ''}`}
              onClick={() => onSelectDate(isoDate)}
              aria-label={`${day} ${monthName}${hasLessons ? ', есть занятия' : ''}`}
              aria-selected={isSelected}
            >
              <span>{day}</span>{hasLessons && <i />}
            </button>
          );
        })}
      </div>
      <div className="calendar-legend"><span><i className="legend-dot planned" /> Есть занятия</span><span><i className="legend-dot chosen" /> Выбранная дата</span></div>
      <div className="selected-day-lessons">
        <div className="selected-day-title"><strong>{new Date(`${selectedDate}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</strong><span>{selectedLessons.length} {selectedLessons.length === 1 ? 'занятие' : selectedLessons.length > 1 && selectedLessons.length < 5 ? 'занятия' : 'занятий'}</span></div>
        {selectedLessons.length ? selectedLessons.slice(0, 2).map((lesson) => (
          <div className="mini-schedule-item" key={lesson.id}>
            <span className="mini-time">{lesson.time}</span><span className="mini-schedule-dot" /><span className="mini-schedule-name">{lesson.title}</span>
          </div>
        )) : <p className="empty-day">На этот день пока ничего не запланировано.</p>}
        {selectedLessons.length > 2 && <p className="more-lessons">Ещё {selectedLessons.length - 2} занятия</p>}
      </div>
    </section>
  );
}
