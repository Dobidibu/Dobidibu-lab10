import { Clock3, Heart, ArrowUpRight, BookOpen } from 'lucide-react';

const categoryClass = {
  'Грамматика': 'tag-grammar',
  'Лексика': 'tag-vocab',
  'Аудирование': 'tag-listening',
  'Чтение': 'tag-reading',
  'Разговорная практика': 'tag-speaking',
};

const languageFlags = {
  Английский: '🇬🇧', Итальянский: '🇮🇹', Французский: '🇫🇷', Немецкий: '🇩🇪', Испанский: '🇪🇸',
};

export default function LessonCard({ lesson, onOpen, isFavorite, onToggleFavorite }) {
  return (
    <article className="lesson-card">
      <button type="button" className="lesson-image-button" onClick={() => onOpen(lesson)} aria-label={`Открыть урок ${lesson.title}`}>
        <img src={lesson.image} alt="" className="lesson-image" loading="lazy" />
        <span className={`lesson-tag ${categoryClass[lesson.category] ?? 'tag-grammar'}`}>{lesson.category}</span>
      </button>
      <button type="button" className={`favorite-button ${isFavorite ? 'favorited' : ''}`} onClick={() => onToggleFavorite(lesson.id)} aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'} title={isFavorite ? 'Убрать из избранного' : 'В избранное'}>
        <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
      <div className="lesson-card-body">
        <div className="lesson-language"><span>{languageFlags[lesson.language] ?? '🌍'}</span>{lesson.language}</div>
        <button type="button" className="lesson-title-button" onClick={() => onOpen(lesson)}><h3>{lesson.title}</h3></button>
        <p className="lesson-subtitle">{lesson.subtitle}</p>
        <div className="lesson-meta"><span><Clock3 size={13} /> {lesson.duration} мин</span><span><BookOpen size={13} /> {lesson.level}</span></div>
        <button type="button" className="lesson-start-button" onClick={() => onOpen(lesson)}>Начать урок <ArrowUpRight size={15} /></button>
      </div>
    </article>
  );
}
