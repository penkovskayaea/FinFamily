// components/ui/Header/Header.tsx
import React from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  title?: string;
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogin?: () => void;
  onLogout?: () => void;
  onRegister?: () => void;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title = 'Fin Family',
  user,
  onLogin,
  onLogout,
  onRegister,
  className = ''
}) => {
  return (
    <header className={`${styles.header} ${className}`}>
      <div className={styles.logo}>
        <h1>{title}</h1>
      </div>
      
      <nav className={styles.navigation}>
        {user ? (
          <div className={styles.userMenu}>
            <div className={styles.userInfo}>
              {user.avatar && (
                <img src={user.avatar} alt={user.name} className={styles.avatar} />
              )}
              <span className={styles.userName}>{user.name}</span>
            </div>
            <button onClick={onLogout} className={styles.logoutButton}>
              Выйти
            </button>
          </div>
        ) : (
          <div className={styles.authButtons}>
            <button onClick={onLogin} className={styles.loginButton}>
              Войти
            </button>
            <button onClick={onRegister} className={styles.registerButton}>
              Регистрация
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;