import { BookOpen, Check, Monitor, Moon, Sparkles, Sun } from 'lucide-react';
import { useI18n } from '../../i18n';
import {
  THEME_META,
  THEME_ORDER,
  useTheme,
  type ThemeId,
  type ThemePreference,
} from '../../theme';
import { cx } from './cx';

const THEME_ICONS: Record<ThemeId, typeof Sun> = {
  light: Sun,
  dark: Moon,
  paper: BookOpen,
  abyss: Sparkles,
};

type ThemeNameKey =
  | 'settings.themeLight'
  | 'settings.themeDark'
  | 'settings.themePaper'
  | 'settings.themeAbyss';

type ThemeDescKey =
  | 'settings.themeLightDescription'
  | 'settings.themeDarkDescription'
  | 'settings.themePaperDescription'
  | 'settings.themeAbyssDescription';

const THEME_KEYS: Record<ThemeId, { name: ThemeNameKey; desc: ThemeDescKey }> = {
  light: {
    name: 'settings.themeLight',
    desc: 'settings.themeLightDescription',
  },
  dark: {
    name: 'settings.themeDark',
    desc: 'settings.themeDarkDescription',
  },
  paper: {
    name: 'settings.themePaper',
    desc: 'settings.themePaperDescription',
  },
  abyss: {
    name: 'settings.themeAbyss',
    desc: 'settings.themeAbyssDescription',
  },
};

export interface ThemeSwitcherProps {
  /** Compact quick-cycle control for the top navigation bar. */
  compact?: boolean;
}

/**
 * Tactile 4-theme selector (Light, Dark, Paper, Abyss) plus System auto-detect.
 */
export function ThemeSwitcher({ compact = false }: ThemeSwitcherProps) {
  const { preference, resolvedTheme, setTheme, cycleTheme } = useTheme();
  const { t } = useI18n();

  const resolvedLabel = t(THEME_KEYS[resolvedTheme].name);
  const preferenceLabel =
    preference === 'system'
      ? `${t('settings.themeSystem')} (${resolvedLabel})`
      : resolvedLabel;

  if (compact) {
    const ActiveIcon = THEME_ICONS[resolvedTheme];
    const swatch = THEME_META[resolvedTheme].swatches;
    const actionLabel = t('settings.themeCycle', { theme: resolvedLabel });

    return (
      <button
        type="button"
        onClick={cycleTheme}
        aria-label={actionLabel}
        title={actionLabel}
        className="flex min-h-[36px] items-center gap-1.5 border border-line bg-surface-folio px-2.5 text-xs font-medium text-ink transition-colors hover:border-accent active:translate-y-px max-md:min-h-[44px]"
      >
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 rounded-full border"
          style={{
            backgroundColor: swatch.accent,
            borderColor: swatch.border,
          }}
        />
        <ActiveIcon className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
        <span className="hidden xl:inline">{resolvedLabel}</span>
      </button>
    );
  }

  const options: {
    id: ThemePreference;
    label: string;
    description: string;
    swatchId?: ThemeId;
  }[] = [
    ...THEME_ORDER.map((id) => ({
      id,
      label: t(THEME_KEYS[id].name),
      description: t(THEME_KEYS[id].desc),
      swatchId: id,
    })),
    {
      id: 'system',
      label: t('settings.themeSystem'),
      description: t('settings.themeSystemDescription', { theme: resolvedLabel }),
    },
  ];

  return (
    <fieldset className="mt-3">
      <legend className="sr-only">{t('settings.theme')}</legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((option) => {
          const active = preference === option.id;
          const isSystem = option.id === 'system';
          const Icon = isSystem ? Monitor : THEME_ICONS[option.id as ThemeId];
          const swatches = option.swatchId
            ? THEME_META[option.swatchId].swatches
            : null;

          return (
            <label
              key={option.id}
              className={cx(
                'flex cursor-pointer flex-col gap-2.5 border p-3 transition-colors',
                isSystem && 'sm:col-span-2',
                active
                  ? 'border-accent bg-surface-folio'
                  : 'border-line bg-surface hover:border-line-strong',
              )}
            >
              <input
                type="radio"
                name="interface-theme"
                value={option.id}
                checked={active}
                onChange={() => setTheme(option.id)}
                className="sr-only"
              />

              {/* Mini UI preview card for the 4 concrete palettes */}
              {swatches && (
                <div
                  aria-hidden="true"
                  className="flex h-12 flex-col justify-between border p-2"
                  style={{
                    backgroundColor: swatches.bg,
                    borderColor: swatches.border,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-1.5 w-10 rounded-full"
                      style={{ backgroundColor: swatches.text }}
                    />
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: swatches.accent }}
                    />
                  </div>
                  <div
                    className="flex items-center justify-between border px-1.5 py-1"
                    style={{
                      backgroundColor: swatches.card,
                      borderColor: swatches.border,
                    }}
                  >
                    <span
                      className="h-1 w-14 rounded-full opacity-75"
                      style={{ backgroundColor: swatches.text }}
                    />
                    <span
                      className="h-1 w-4 rounded-full"
                      style={{ backgroundColor: swatches.accent }}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={cx(
                    'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                    active
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-line-strong',
                  )}
                >
                  {active && <Check className="h-3 w-3" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-sm font-semibold leading-snug text-ink">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
                    <span>{option.label}</span>
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                    {option.description}
                  </span>
                </span>
              </div>
            </label>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        {t('settings.themeChanged', { theme: preferenceLabel })}
      </p>
    </fieldset>
  );
}
