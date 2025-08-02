import { useTranslation } from 'react-i18next';
import styles from './Header.module.scss'
import { Link } from 'react-router-dom';

export const Header = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };


  return (
    <header className={styles.header}>
      <h1 className={styles.headerHeading}><Link to="/">🌍 {t('title')}</Link></h1>
      <div className={styles.languageSwitchButtons}>
      <button onClick={() => changeLanguage('en')} className={`${styles.languageSwitchButton} ${i18n.language === 'en' ? styles.activeSwitchButton : ''}`}>EN</button>
      <button onClick={() => changeLanguage('ru')} className={`${styles.languageSwitchButton} ${i18n.language === 'ru' ? styles.activeSwitchButton : ''}`}>RU</button>
      </div>
    </header>
  )
}
