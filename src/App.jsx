import { useState, useEffect } from 'react';
import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { FaInstagram, FaGithub } from 'react-icons/fa';
import QRCodeGenerator from './components/QRCodeGenerator';
import './index.css';

const translations = {
  pt: {
    eyebrow: 'Paroni System // Gerador de QR Code',
    heroTitle: 'QR Custom',
    heroSub: 'Crie QR Codes personalizados para links, Pix, Wi-Fi, contatos e mais — direto no navegador.',
    selectLang: 'Selecionar Idioma',
    toggleTheme: 'Alternar Tema',
    portfolio: 'rafaelparoni.dev',
  },
  en: {
    eyebrow: 'Paroni System // QR Code Generator',
    heroTitle: 'QR Custom',
    heroSub: 'Create custom QR Codes for links, Pix, Wi-Fi, contacts, and more — right in your browser.',
    selectLang: 'Select Language',
    toggleTheme: 'Toggle Theme',
    portfolio: 'rafaelparoni.dev',
  },
  es: {
    eyebrow: 'Paroni System // Generador de QR Code',
    heroTitle: 'QR Custom',
    heroSub: 'Crea Códigos QR personalizados para enlaces, Pix, Wi-Fi, contactos y más — directo en tu navegador.',
    selectLang: 'Seleccionar Idioma',
    toggleTheme: 'Cambiar Tema',
    portfolio: 'rafaelparoni.dev',
  },
};

function App() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('pt');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    const savedLang = localStorage.getItem('lang');
    if (savedLang && translations[savedLang]) {
      setLang(savedLang);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleLangChange = (e) => {
    const newLang = e.target.value;
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  const t = translations[lang] || translations.pt;

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="container navbar__inner">
          <div className="navbar__left">
            <a href="#" className="navbar__brand">
              <img
                src="/favicon.svg"
                alt=""
                aria-hidden="true"
                className="navbar__brand-icon"
                width="24"
                height="24"
              />
              <span>QR CUSTOM</span>
              <span className="navbar__brand-tag">PARONI SYSTEM</span>
            </a>

            <a
              href="https://rafaelparoni.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__portfolio-link"
            >
              <span>{t.portfolio}</span>
              <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="navbar__actions">
            <a
              href={import.meta.env.VITE_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__icon-btn"
              aria-label="Instagram"
            >
              <FaInstagram size={17} />
            </a>
            <a
              href={import.meta.env.VITE_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__icon-btn"
              aria-label="GitHub"
            >
              <FaGithub size={17} />
            </a>

            <span className="navbar__divider" aria-hidden="true" />

            <select
              className="navbar__lang-select"
              value={lang}
              onChange={handleLangChange}
              aria-label={t.selectLang}
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
              <option value="es">ES</option>
            </select>

            <button
              type="button"
              className="navbar__icon-btn"
              onClick={toggleTheme}
              aria-label={t.toggleTheme}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <section className="page-header animate-fade-in">
            <div className="eyebrow">
              <span className="eyebrow__mark" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>
            <div className="page-header__row">
              <h1 className="page-header__title">{t.heroTitle}</h1>
              <p className="page-header__subtitle">{t.heroSub}</p>
            </div>
          </section>

          <QRCodeGenerator lang={lang} />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__inner">
            <span>© {new Date().getFullYear()} Rafael Paroni — Paroni System</span>
            <a
              href="https://rafaelparoni.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <span>{t.portfolio}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
