import { Check } from 'lucide-react';
import { useI18n, type Locale } from '../../i18n';
import { cx } from './cx';

const OPTIONS: {
  id: Locale;
  nativeLabel: string;
  descriptionKey: 'settings.englishDescription' | 'settings.tamilDescription';
}[] = [
  {
    id: 'en',
    nativeLabel: 'English',
    descriptionKey: 'settings.englishDescription',
  },
  {
    id: 'ta',
    nativeLabel: 'தமிழ்',
    descriptionKey: 'settings.tamilDescription',
  },
];

export interface LanguageSwitcherProps {
  /** Single-row segmented switcher for the top bar. */
  compact?: boolean;
}

/**
 * Language / மொழி control. Both options always render in their own script;
 * only the surrounding description changes with the active locale.
 */
export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useI18n();
  const activeName = locale === 'ta' ? 'தமிழ்' : 'English';

  if (compact) {
    return (
      <div
        role="group"
        aria-label={t('settings.language')}
        className="flex items-center border border-line bg-surface-folio p-0.5"
      >
        {OPTIONS.map((option) => {
          const active = locale === option.id;
          return (
            <button
              key={option.id}
              type="button"
              lang={option.id}
              aria-pressed={active}
              onClick={() => setLocale(option.id)}
              className={cx(
                'min-h-[36px] px-2 text-xs font-medium transition-colors max-md:min-h-[44px]',
                active
                  ? 'bg-ink text-on-ink'
                  : 'text-ink-muted hover:text-ink',
              )}
            >
              {option.id === 'en' ? 'EN' : 'தமிழ்'}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <fieldset className="mt-3">
      <legend className="sr-only">{t('settings.language')}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {OPTIONS.map((option) => {
          const active = locale === option.id;
          return (
            <label
              key={option.id}
              className={cx(
                'flex cursor-pointer items-start gap-3 border p-3 transition-colors',
                active
                  ? 'border-accent bg-surface-folio'
                  : 'border-line bg-surface hover:border-line-strong',
              )}
            >
              <input
                type="radio"
                name="interface-language"
                value={option.id}
                checked={active}
                onChange={() => setLocale(option.id)}
                className="sr-only"
              />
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
              <span className="min-w-0">
                <span
                  lang={option.id}
                  className="block text-sm font-semibold leading-relaxed text-ink"
                >
                  {option.nativeLabel}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                  {t(option.descriptionKey)}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        {t('settings.languageChanged', { language: activeName })}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {t('settings.persisted')}
      </p>
    </fieldset>
  );
}
