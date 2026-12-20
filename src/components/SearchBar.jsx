import { Search, ChevronDown } from 'lucide-react';
import { LANGUAGES } from '../data/initialLessons';

export default function SearchBar({ value, onChange, language, onLanguageChange }) {
  return (
    <div className="search-language-group">
      <label className="search-field">
        <Search size={18} />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Поиск уроков, тем, слов..."
          aria-label="Поиск уроков"
        />
        <kbd>⌘ K</kbd>
      </label>
      <label className="language-select-wrap">
        <span className="language-flag">{LANGUAGES.find((item) => item.value === language)?.flag ?? '🌍'}</span>
        <select value={language} onChange={(event) => onLanguageChange(event.target.value)} aria-label="Выбрать язык">
          {LANGUAGES.map((item) => <option key={item.value} value={item.value}>{item.value}</option>)}
        </select>
        <ChevronDown size={15} />
      </label>
    </div>
  );
}
