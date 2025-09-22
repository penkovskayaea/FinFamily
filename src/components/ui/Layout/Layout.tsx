import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className={styles.layout}>
      <Header />
      
      {/* Навигация */}
      <nav className={styles.navigation}>
        <Link 
          to="/" 
          className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}
        >
          Главная
        </Link>
        <Link 
          to="/login" 
          className={`${styles.navLink} ${location.pathname === '/login' ? styles.active : ''}`}
        >
          Логин
        </Link>
        <Link 
          to="/dashboard" 
          className={`${styles.navLink} ${location.pathname === '/dashboard' ? styles.active : ''}`}
        >
          Дашборд
        </Link>
      </nav>
      
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
};

export default Layout;