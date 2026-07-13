import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit3, Settings, BarChart2, BookOpen } from 'lucide-react';
import { getMyNovels } from '../data/store';
import type { Novel } from '../data/mock';
import styles from './WriterDashboard.module.css';

const WriterDashboard: React.FC = () => {
  const [myNovels, setMyNovels] = useState<Novel[]>([]);

  useEffect(() => {
    setMyNovels(getMyNovels());
  }, []);

  return (
    <div className={styles.dashboard}>
      <div className={styles.sidebar}>
        <div className={styles.authorInfo}>
          <div className={styles.avatar}>작</div>
          <div>
            <div className={styles.authorName}>신인 작가</div>
            <div className={styles.authorMeta}>프론트엔드 연재중</div>
          </div>
        </div>
        
        <nav className={styles.nav}>
          <a href="#" className={`${styles.navItem} ${styles.active}`}>내 작품 관리</a>
          <button onClick={() => alert('수익 정산 시스템은 준비 중입니다.')} className={styles.navItem}>수익 통계 <span className={styles.soonBadge}>준비중</span></button>
          <button onClick={() => alert('독자 반응 분석은 준비 중입니다.')} className={styles.navItem}>독자 반응 <span className={styles.soonBadge}>준비중</span></button>
          <button onClick={() => alert('설정 기능은 준비 중입니다.')} className={styles.navItem}>설정 <span className={styles.soonBadge}>준비중</span></button>
        </nav>
      </div>

      <div className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>내 작품 관리</h1>
          <Link to="/writer/novel/new" className={styles.createBtn}>
            <Plus size={18} />
            새 작품 만들기
          </Link>
        </div>

        {myNovels.length === 0 ? (
          <div className={styles.emptyState}>
            <BookOpen size={48} className={styles.emptyIcon} />
            <h3>아직 작성한 작품이 없습니다.</h3>
            <p>지금 바로 당신의 상상력을 세상에 펼쳐보세요!</p>
            <Link to="/writer/novel/new" className={styles.createBtnLarge}>
              <Plus size={18} /> 첫 작품 만들기
            </Link>
          </div>
        ) : (
          <div className={styles.novelList}>
            {myNovels.map(novel => (
              <div key={novel.id} className={styles.novelItem}>
                <div 
                  className={styles.novelClickableArea} 
                  onClick={() => window.location.href = `/writer/novel/${novel.id}/episodes`}
                  style={{ display: 'flex', gap: '24px', flex: 1, cursor: 'pointer' }}
                >
                  <div className={styles.coverWrapper}>
                    {novel.coverUrl ? (
                      <img src={novel.coverUrl} alt={novel.title} className={styles.cover} />
                    ) : (
                      <div className={styles.coverPlaceholder}>NO COVER</div>
                    )}
                  </div>
                  
                  <div className={styles.info}>
                    <div className={styles.meta}>
                      <span className={styles.status}>{novel.status}</span>
                      <span className={styles.epCount}>총 {novel.episodes.length}화</span>
                    </div>
                    <h3 className={styles.novelTitle}>{novel.title}</h3>
                    <p className={styles.novelSynopsis}>{novel.synopsis.split('\n')[0]}</p>
                    
                    <div className={styles.stats}>
                      <div className={styles.stat}>
                        <span className={styles.statLabel}>조회수</span>
                        <span className={styles.statValue}>{novel.views.toLocaleString()}</span>
                      </div>
                      <div className={styles.stat}>
                        <span className={styles.statLabel}>선호작</span>
                        <span className={styles.statValue}>{novel.likes.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.actions}>
                  <Link to={`/writer/episode/new/${novel.id}`} className={styles.actionBtn}>
                    <Edit3 size={16} />
                    회차 작성
                  </Link>
                  <Link to={`/writer/novel/edit/${novel.id}`} className={styles.actionBtnSecondary}>
                    <Settings size={16} />
                    작품 수정
                  </Link>
                  <button className={styles.actionBtnSecondary} disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                    <BarChart2 size={16} />
                    통계
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WriterDashboard;
