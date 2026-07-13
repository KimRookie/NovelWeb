import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Play, Info, Gift } from 'lucide-react';
import BentoCard from '../components/BentoCard';
import { BANNERS, TODAYS_BEST, NEW_AND_HOT, COMPLETED_BEST } from '../data/mock';
import type { Genre } from '../data/mock';
import styles from './Home.module.css';
import { Link } from 'react-router-dom';

const GENRES: (Genre | '전체')[] = ['전체', '판타지', '무협', '현대판타지', '로맨스', '로판', '대체역사', 'BL'];

const Home: React.FC = () => {
  const [currentHero, setCurrentHero] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState<Genre | '전체'>('전체');
  const [scrolled, setScrolled] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleThumbClick = (idx: number) => {
    setCurrentHero(idx);
    startTimer();
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const filteredNew = selectedGenre === '전체' ? NEW_AND_HOT : NEW_AND_HOT.filter(n => n.genres.includes(selectedGenre as Genre));
  const filteredRank = selectedGenre === '전체' ? TODAYS_BEST : TODAYS_BEST.filter(n => n.genres.includes(selectedGenre as Genre));

  return (
    <div className={styles.home}>
      {/* Redesigned Compact Hero Banner */}
      <section 
        className={styles.heroSection}
        onMouseEnter={stopTimer}
        onMouseLeave={startTimer}
      >
        {BANNERS.map((banner, idx) => (
          <div 
            key={banner.id}
            className={`${styles.heroSlide} ${idx === currentHero ? styles.active : ''}`}
          >
            {/* Blurred background for atmosphere */}
            <div 
              className={styles.heroBgBlur} 
              style={{ backgroundImage: `url(${banner.coverUrl})` }} 
            />
            
            <div className={`container ${styles.heroContainer}`}>
              {/* Left Side: Info */}
              <div className={styles.heroContent}>
                <div className={styles.heroTags}>
                  {banner.type === 'event' ? (
                    <span className={styles.badgeEvent}>EVENT</span>
                  ) : (
                    <>
                      <span className={styles.badgeGenre}>{banner.genres?.[0]}</span>
                      <span className={styles.badgeAuthor}>{banner.author} 지음</span>
                    </>
                  )}
                </div>
                
                <h1 className={styles.heroTitle}>{banner.title}</h1>
                <p className={styles.heroSubtitle}>{banner.subtitle}</p>
                
                <div className={styles.heroActions}>
                  {banner.type === 'novel' ? (
                    <>
                      <Link to={`/novel/${banner.novelId}`} className={styles.btnPrimary}>
                        <Play size={18} fill="currentColor" /> 작품 보기
                      </Link>
                    </>
                  ) : (
                    <button onClick={() => alert('해당 이벤트 페이지는 준비 중입니다.')} className={styles.btnEvent}>
                      <Gift size={18} /> 이벤트 참여하기
                    </button>
                  )}
                </div>
              </div>

              {/* Right Side: Distinct Cover */}
              <div className={styles.heroVisual}>
                <img 
                  src={banner.coverUrl} 
                  alt={banner.title} 
                  className={`${styles.heroCoverImage} ${banner.type === 'event' ? styles.eventCover : ''}`} 
                />
              </div>
            </div>
          </div>
        ))}

        {/* Floating Thumbnails at bottom right */}
        <div className={`container ${styles.thumbContainer}`}>
          <div className={styles.thumbnailSelector}>
            {BANNERS.map((banner, idx) => (
              <button 
                key={banner.id}
                className={`${styles.thumbBtn} ${idx === currentHero ? styles.activeThumb : ''}`}
                onClick={() => handleThumbClick(idx)}
              >
                <div className={styles.thumbProgressBar}>
                  {idx === currentHero && <div className={styles.thumbProgressFill} />}
                </div>
                <div className={styles.thumbText}>{banner.type === 'event' ? '이벤트' : banner.title}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Floating Glassmorphic Filter (Sticky) */}
      <div className={`${styles.floatingFilter} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.filterTrack}>
          {GENRES.map(genre => (
            <button 
              key={genre}
              className={`${styles.filterBtn} ${selectedGenre === genre ? styles.activeFilter : ''}`}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid Content */}
      <section className={styles.bentoSection}>
        <div className="container">
          
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              실시간 <span className="text-accent">TOP</span> 랭킹
            </h2>
            <Link to="/ranking" className={styles.moreBtn}>전체보기 <ChevronRight size={18} /></Link>
          </div>

          <div className={styles.bentoGrid}>
            {filteredRank.length > 0 && <BentoCard novel={filteredRank[0]} size="large" rank={1} />}
            {filteredRank.length > 1 && <BentoCard novel={filteredRank[1]} size="tall" rank={2} />}
            {filteredRank.length > 2 && <BentoCard novel={filteredRank[2]} size="tall" rank={3} />}
            {filteredRank.length > 3 && <BentoCard novel={filteredRank[3]} size="wide" rank={4} />}
            {filteredRank.slice(4, 8).map((novel, idx) => (
              <BentoCard key={novel.id} novel={novel} size="standard" rank={idx + 5} />
            ))}
            {filteredRank.length === 0 && (
              <div style={{ padding: '60px', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-tertiary)' }}>해당 장르의 랭킹 데이터가 없습니다.</div>
            )}
          </div>

          <div className={styles.sectionHeader} style={{ marginTop: '80px' }}>
            <h2 className={styles.sectionTitle}>
              주목해야 할 <span className={styles.highlightText}>신작</span>
            </h2>
          </div>

          <div className={styles.bentoGridAlt}>
            {filteredNew.length > 0 && <BentoCard novel={filteredNew[0]} size="wide" />}
            {filteredNew.length > 1 && <BentoCard novel={filteredNew[1]} size="wide" />}
            {filteredNew.slice(2, 6).map((novel) => (
              <BentoCard key={novel.id} novel={novel} size="standard" />
            ))}
            {filteredNew.length === 0 && (
              <div style={{ padding: '60px', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-tertiary)' }}>해당 장르의 신작 데이터가 없습니다.</div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;
