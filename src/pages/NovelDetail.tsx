import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, Star, Clock, Users, List, Play } from 'lucide-react';
import { MOCK_NOVELS } from '../data/mock';
import { getFavorites, toggleFavorite, getReadingHistory } from '../data/store';
import styles from './NovelDetail.module.css';

const formatNumber = (num: number) => {
  if (num >= 10000) return (num / 10000).toFixed(1) + '만';
  if (num >= 1000) return (num / 1000).toFixed(1) + '천';
  return num.toString();
};

const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
};

const NovelDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const novel = MOCK_NOVELS.find(n => n.id === id);
  const [activeTab, setActiveTab] = useState<'episodes' | 'info'>('episodes');
  const [isFav, setIsFav] = useState(false);
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  useEffect(() => {
    if (id) {
      setIsFav(getFavorites().includes(id));
    }
  }, [id]);

  const handleToggleFav = () => {
    if (id) {
      const newState = toggleFavorite(id);
      setIsFav(newState);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('주소가 복사되었습니다.');
  };

  if (!novel) return <div className="container" style={{ padding: '40px 0' }}>작품을 찾을 수 없습니다.</div>;

  const history = getReadingHistory();
  const lastRead = history[novel.id];
  // novel.episodes is sorted newest first in mock data. So the first chronological episode is the last element.
  const firstEp = novel.episodes[novel.episodes.length - 1];
  const targetEpId = lastRead ? lastRead.episodeId : firstEp.id;
  const readText = lastRead ? '이어보기' : '첫화보기';

  const sortedEpisodes = [...novel.episodes].sort((a, b) => {
    if (sortOrder === 'desc') {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    } else {
      return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
    }
  });

  return (
    <div className={styles.detailPage}>
      {/* Header Section */}
      <div className={styles.headerBg}>
        <div className={styles.blurBg} style={{ backgroundImage: `url(${novel.coverUrl})` }} />
        <div className={`container ${styles.headerContainer}`}>
          <div className={styles.coverWrapper}>
            <img src={novel.coverUrl} alt={novel.title} className={styles.cover} />
          </div>
          <div className={styles.info}>
            <div className={styles.meta}>
              <span className={styles.genre}>{novel.genres.join(', ')}</span>
              {novel.isExclusive && <span className={styles.badgeExclusive}>독점</span>}
              <span className={styles.badgeStatus}>{novel.status}</span>
            </div>
            
            <h1 className={styles.title}>{novel.title}</h1>
            <div className={styles.author}>{novel.author}</div>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <Users size={16} />
                <span>{formatNumber(novel.views)}</span>
              </div>
              <div className={styles.statItem}>
                <Star size={16} className="text-accent" />
                <span>{novel.rating.toFixed(1)}</span>
              </div>
              <div className={styles.statItem}>
                <Heart size={16} className={styles.iconHeart} />
                <span>{formatNumber(novel.likes + (isFav ? 1 : 0))}</span>
              </div>
              <div className={styles.statItem}>
                <List size={16} />
                <span>총 {novel.episodes.length}화</span>
              </div>
            </div>

            <div className={styles.actions}>
              <Link to={`/reader/${novel.id}/${targetEpId}`} className={styles.btnPrimary}>
                <Play size={18} fill="currentColor" />
                {readText}
              </Link>
              <button 
                className={styles.btnSecondary} 
                onClick={handleToggleFav}
                style={{ backgroundColor: isFav ? 'rgba(0, 210, 130, 0.2)' : undefined, borderColor: isFav ? 'var(--accent-color)' : undefined }}
              >
                <Heart size={18} fill={isFav ? "var(--accent-color)" : "none"} color={isFav ? "var(--accent-color)" : "currentColor"} />
                {isFav ? '선호작 해제' : '선호작 추가'}
              </button>
              <button className={styles.btnIcon} onClick={handleShare}>
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container">
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'episodes' ? styles.active : ''}`}
            onClick={() => setActiveTab('episodes')}
          >
            회차 <span className={styles.tabCount}>{novel.episodes.length}</span>
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'info' ? styles.active : ''}`}
            onClick={() => setActiveTab('info')}
          >
            작품소개
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'episodes' ? (
            <div className={styles.episodeList}>
              <div className={styles.listHeader}>
                <span className={styles.listTitle}>전체 회차</span>
                <div className={styles.listControls}>
                  <button 
                    className={`${styles.sortBtn} ${sortOrder === 'desc' ? styles.activeSort : ''}`} 
                    onClick={() => setSortOrder('desc')}
                    style={{ fontWeight: sortOrder === 'desc' ? 700 : 400, color: sortOrder === 'desc'  ? 'var(--text-primary)' : undefined }}
                  >
                    최신순
                  </button>
                  <span className={styles.divider}>|</span>
                  <button 
                    className={`${styles.sortBtn} ${sortOrder === 'asc' ? styles.activeSort : ''}`} 
                    onClick={() => setSortOrder('asc')}
                    style={{ fontWeight: sortOrder === 'asc' ? 700 : 400, color: sortOrder === 'asc'  ? 'var(--text-primary)' : undefined }}
                  >
                    1화부터
                  </button>
                </div>
              </div>
              
              {sortedEpisodes.map((ep, idx) => (
                <Link to={`/reader/${novel.id}/${ep.id}`} key={ep.id} className={styles.episodeItem}>
                  <div className={styles.epMain}>
                    <h4 className={styles.epTitle}>{ep.title}</h4>
                    <div className={styles.epMeta}>
                      <span>{formatDate(ep.publishedAt)}</span>
                      <span>조회 {formatNumber(ep.views)}</span>
                      <span>{ep.wordCount.toLocaleString()}자</span>
                    </div>
                  </div>
                  <div className={styles.epAction}>
                    보러가기
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.infoTab}>
              <div className={styles.synopsis}>
                {novel.synopsis.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <div className={styles.tags}>
                {novel.genres.map(g => (
                  <span key={g} className={styles.tag}>#{g}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NovelDetail;
