import styles from './Header.module.scss'
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.headerHeading}><Link to="/">🌍 Country Explorer</Link></h1>
    </header>
  )
}
