import { useTheme, type ThemeMode } from '../context/themeStore';

const THEME_OPTIONS: ReadonlyArray<{
  value: ThemeMode;
  label: string;
  icon: string;
}> = [
  { value: 'light', label: 'Light', icon: 'light_mode' },
  { value: 'dark', label: 'Dark', icon: 'dark_mode' },
  { value: 'system', label: 'System', icon: 'contrast' },
];

export interface ThemeSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function ThemeSwitcher({ compact = false, className = '' }: ThemeSwitcherProps) {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className={`inline-flex items-center p-0.5 rounded bg-surface border border-outline-variant ${className}`.trim()}
    >
      {THEME_OPTIONS.map((option) => {
        const isActive = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            data-theme-option={option.value}
            aria-pressed={isActive}
            onClick={() => setMode(option.value)}
            className={`theme-switch-btn inline-flex items-center gap-1 ${
              compact ? 'px-1.5 py-0.5' : 'px-2 py-0.5'
            } rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer`}
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              {option.icon}
            </span>
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
