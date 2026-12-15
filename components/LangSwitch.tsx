import { L, href, type Lang } from '@/lib/i18n';
import s from './LangSwitch.module.css';

export function LangSwitch({ lang, page }: { lang: Lang; page: string }) {
  return (
    <nav className={s.lang} aria-label={L(lang, 'Bahasa', 'Language')}>
      <a href={href('id', page)} hrefLang="id" lang="id" aria-current={lang === 'id' ? 'true' : undefined}>ID</a>
      <a href={href('en', page)} hrefLang="en" lang="en" aria-current={lang === 'en' ? 'true' : undefined}>EN</a>
    </nav>
  );
}
