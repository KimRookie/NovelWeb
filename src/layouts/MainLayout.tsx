import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, PenTool, BookOpen, Moon, Sun } from 'lucide-react';
import { getTheme, setTheme } from '../data/store';
import type { ThemeType } from '../data/store';
import styles from './MainLayout.module.css';

const MainLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('dark');

  useEffect(() => {
    setCurrentTheme(getTheme());
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleTheme = () => {
    const newTheme = currentTheme === 'dark' ? 'comfort' : 'dark';
    setCurrentTheme(newTheme);
    setTheme(newTheme);
  };

  return (
    <div className={styles.layout}>
      <a href="#main-content" className="sr-only">본문 바로가기</a>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link to="/" className={styles.logo}>
            <BookOpen className="text-accent" size={28} />
            <span>NOVEL<span className="text-accent">PIA</span></span>
          </Link>
          
          <nav className={styles.nav}>
            <Link to="/" className={location.pathname === '/' ? styles.active : ''}>홈</Link>
            <Link to="/ranking" className={location.pathname === '/ranking' ? styles.active : ''}>랭킹</Link>
            <Link to="/library" className={location.pathname === '/library' ? styles.active : ''}>내 서재</Link>
          </nav>
          
          <div className={styles.actions}>
            <form className={styles.searchBar} onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="제목, 작가 검색" 
                aria-label="검색어 입력"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button type="submit" aria-label="검색"><Search size={18} /></button>
            </form>
            <button onClick={toggleTheme} className={styles.iconBtn} aria-label={currentTheme === 'dark' ? '컴포트 모드로 변경' : '다크 모드로 변경'} title={currentTheme === 'dark' ? '컴포트 모드로 변경' : '다크 모드로 변경'}>
              {currentTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link to="/writer" className={styles.iconBtn} title="작가의 뜰" aria-label="작가의 뜰">
              <PenTool size={20} />
            </Link>
            <button className={styles.iconBtn} title="프로필" aria-label="내 프로필">
              <User size={20} />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerLogo}>NOVELPIA</div>
          <p className={styles.footerText}>
            (주)노벨피아 | 대표자: 김철수 | 사업자등록번호: 123-45-67890<br />
            서울특별시 강남구 테헤란로 123, 4층<br />
            고객센터: 1588-0000 | 이메일: support@novelpia.com
          </p>
          <div className={styles.footerLinks}>
            <button onClick={() => alert('준비 중입니다.')} className={styles.footerLink}>이용약관</button>
            <button onClick={() => alert('준비 중입니다.')} className={styles.footerLink}>개인정보처리방침</button>
            <button onClick={() => alert('준비 중입니다.')} className={styles.footerLink}>청소년보호정책</button>
          </div>
          <p className={styles.copyright}>© NOVELPIA Corp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
