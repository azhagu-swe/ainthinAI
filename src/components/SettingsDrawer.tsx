import { useI18n } from '../i18n';
import { Drawer } from './ui/Drawer';
import { LanguageSwitcher } from './ui/LanguageSwitcher';
import { ThemeSwitcher } from './ui/ThemeSwitcher';

export function SettingsDrawer({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();

  return (
    <Drawer
      id="drawer-settings"
      title={t('settings.title')}
      subtitle={t('settings.subtitle')}
      onClose={onClose}
      className="md:max-w-md"
    >
      <div className="space-y-6 px-5 py-4">
        <section aria-labelledby="settings-theme-heading">
          <h3
            id="settings-theme-heading"
            className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {t('settings.theme')}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            {t('settings.themeDescription')}
          </p>
          <ThemeSwitcher />
        </section>

        <section
          aria-labelledby="settings-language-heading"
          className="border-t border-line pt-5"
        >
          <h3
            id="settings-language-heading"
            className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {t('settings.language')}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            {t('settings.languageDescription')}
          </p>
          <LanguageSwitcher />
        </section>
      </div>
    </Drawer>
  );
}
