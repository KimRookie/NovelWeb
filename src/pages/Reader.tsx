import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, List, Settings, ChevronRight, Bookmark, X } from 'lucide-react';
import { MOCK_NOVELS } from '../data/mock';
import { updateReadingHistory, getStorage, setStorage, getFavorites, toggleFavorite } from '../data/store';
import styles from './Reader.module.css';

const Reader: React.FC = () => {
  const { novelId, episodeId } = useParams<{ novelId: string, episodeId: string }>();
  const navigate = useNavigate();
  
  const novel = MOCK_NOVELS.find(n => n.id === novelId);
  const episodeIdx = novel?.episodes.findIndex(ep => ep.id === episodeId) ?? -1;
  const episode = novel?.episodes[episodeIdx];
  
  const [showUI, setShowUI] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  
  // Persist settings
  const [fontSize, setFontSize] = useState(() => getStorage('reader_fontSize', 18));
  const [lineHeight, setLineHeight] = useState(() => getStorage('reader_lineHeight', 1.8));
  
  // Bookmark state (We'll use Favorites as a proxy for bookmarking the novel, or a separate bookmark state)
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    if (novelId) {
      setIsBookmarked(getFavorites().includes(novelId));
    }
  }, [novelId]);

  const handleToggleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (novelId) {
      setIsBookmarked(toggleFavorite(novelId));
    }
  };

  useEffect(() => {
    setStorage('reader_fontSize', fontSize);
  }, [fontSize]);

  useEffect(() => {
    setStorage('reader_lineHeight', lineHeight);
  }, [lineHeight]);

  useEffect(() => {
    if (novelId && episodeId && episodeIdx > -1) {
      updateReadingHistory(novelId, episodeId, episodeIdx);
      window.scrollTo(0, 0); // Scroll to top when episode changes
    }
  }, [novelId, episodeId, episodeIdx]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY && currentScrollY > 50) {
            setShowUI(false);
            setShowSettings(false);
          } else if (currentScrollY < lastScrollY) {
            setShowUI(true);
          }
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!novel || !episode) return <div>회차를 찾을 수 없습니다.</div>;

  // The episodes array is reversed (latest episode is at index 0).
  // So to go to the PREVIOUS chronological episode, we need episodeIdx + 1
  // To go to the NEXT chronological episode, we need episodeIdx - 1
  const prevEp = episodeIdx < novel.episodes.length - 1 ? novel.episodes[episodeIdx + 1] : null;
  const nextEp = episodeIdx > 0 ? novel.episodes[episodeIdx - 1] : null;

  const navigateEpisode = (e: React.MouseEvent, targetId: string) => {
    e.stopPropagation();
    navigate(`/reader/${novel.id}/${targetId}`);
  };

  return (
    <div className={styles.reader} onClick={() => { 
      if (window.getSelection()?.toString().length === 0) {
        setShowUI(!showUI); 
        setShowSidebar(false); 
        setShowSettings(false); 
      }
    }}>
      
      {/* Top Navigation */}
      <div className={`${styles.topBar} ${showUI ? styles.visible : ''}`} onClick={e => e.stopPropagation()}>
        <button className={styles.iconBtn} aria-label="작품 상세로 이동" onClick={() => navigate(`/novel/${novel.id}`)}>
          <ChevronLeft size={24} />
        </button>
        
        <div className={styles.titleInfo}>
          <div className={styles.novelTitle}>{novel.title}</div>
          <div className={styles.epTitle}>{episode.title}</div>
        </div>
        
        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="설정 메뉴 열기" onClick={() => { setShowSettings(!showSettings); setShowSidebar(false); }}>
            <Settings size={24} />
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className={styles.settingsPanel} role="dialog" aria-modal="true" aria-label="뷰어 설정" onClick={e => e.stopPropagation()}>
          <div className={styles.settingRow}>
            <span>글자 크기</span>
            <div className={styles.controls}>
              <button onClick={() => setFontSize(Math.max(14, fontSize - 1))}>-</button>
              <span>{fontSize}</span>
              <button onClick={() => setFontSize(Math.min(28, fontSize + 1))}>+</button>
            </div>
          </div>
          <div className={styles.settingRow}>
            <span>줄 간격</span>
            <div className={styles.controls}>
              <button onClick={() => setLineHeight(Math.max(1.4, lineHeight - 0.2))}>-</button>
              <span>{lineHeight.toFixed(1)}</span>
              <button onClick={() => setLineHeight(Math.min(2.4, lineHeight + 0.2))}>+</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={styles.canvasContainer}>
        <div 
          className={styles.content}
          style={{ fontSize: `${fontSize}px`, lineHeight: lineHeight }}
        >
          <h1 className={styles.contentTitle}>{episode.title}</h1>
          {episode.content.split('\n').map((paragraph, i) => (
            <p key={i} className={styles.paragraph}>
              {paragraph || '\u00A0'}
            </p>
          ))}
          
          {/* End of chapter navigation (always visible at bottom) */}
          <div className={styles.endNavigation}>
            <button 
              className={`${styles.endNavBtn} ${!prevEp ? styles.disabled : ''}`} 
              onClick={(e) => prevEp && navigateEpisode(e, prevEp.id)}
            >
              <ChevronLeft size={18} /> 이전화
            </button>
            <button 
              className={`${styles.endNavBtn} ${!nextEp ? styles.disabled : ''}`} 
              onClick={(e) => nextEp && navigateEpisode(e, nextEp.id)}
            >
              다음화 <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className={`${styles.bottomBar} ${showUI ? styles.visible : ''}`} onClick={e => e.stopPropagation()}>
        <button 
          className={styles.navBtn} 
          disabled={!prevEp}
          onClick={(e) => prevEp && navigateEpisode(e, prevEp.id)}
        >
          <ChevronLeft size={20} />
          이전화
        </button>
        
        <div className={styles.centerActions}>
          <button className={styles.actionBtn} onClick={() => { setShowSidebar(!showSidebar); setShowSettings(false); }}>
            <List size={20} />
            목록
          </button>
          <button className={`${styles.actionBtn} ${isBookmarked ? styles.activeAction : ''}`} onClick={handleToggleBookmark}>
            <Bookmark size={20} fill={isBookmarked ? "currentColor" : "none"} />
            책갈피
          </button>
        </div>
        
        <button 
          className={styles.navBtn}
          disabled={!nextEp}
          onClick={(e) => nextEp && navigateEpisode(e, nextEp.id)}
        >
          다음화
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Episode List Sidebar */}
      <div className={`${styles.sidebarOverlay} ${showSidebar ? styles.showSidebar : ''}`} onClick={() => setShowSidebar(false)}>
        <div className={styles.sidebar} role="dialog" aria-modal="true" aria-label="회차 목록" onClick={e => e.stopPropagation()}>
          <div className={styles.sidebarHeader}>
            <h3>목록</h3>
            <button aria-label="목록 닫기" onClick={() => setShowSidebar(false)}><X size={20} /></button>
          </div>
          <div className={styles.episodeList}>
            {novel.episodes.map((ep, idx) => (
              <button 
                key={ep.id}
                className={`${styles.episodeItem} ${idx === episodeIdx ? styles.currentEp : ''}`}
                onClick={(e) => {
                  navigateEpisode(e, ep.id);
                  setShowSidebar(false);
                }}
              >
                <div className={styles.epItemTitle}>{ep.title}</div>
                <div className={styles.epItemMeta}>{new Date(ep.publishedAt).toLocaleDateString()}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Reader;
