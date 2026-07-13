import React, { useState, useEffect } from 'react';
import { MOCK_NOVELS } from '../data/mock';
import { getFavorites, getReadingHistoryArray } from '../data/store';
import type { ReadingProgress } from '../data/store';
import type { Novel } from '../data/mock';
import NovelCard from '../components/NovelCard';
import styles from './Library.module.css';

const Library: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reading' | 'favorites'>('reading');
  const [readingList, setReadingList] = useState<{ novel: Novel; progress: ReadingProgress }[]>([]);
  const [favoriteList, setFavoriteList] = useState<Novel[]>([]);

  useEffect(() => {
    const history = getReadingHistoryArray();
    const favs = getFavorites();

    const rList = history
      .map(h => ({ novel: MOCK_NOVELS.find(n => n.id === h.novelId), progress: h }))
      .filter((item): item is { novel: Novel; progress: ReadingProgress } => item.novel !== undefined);
      
    const fList = favs
      .map(id => MOCK_NOVELS.find(n => n.id === id))
      .filter((n): n is Novel => n !== undefined);

    setReadingList(rList);
    setFavoriteList(fList);
  }, [activeTab]);

  return (
    <div className="container">
      <div className={styles.library}>
        <div className={styles.header}>
          <h1 className={styles.title}>내 서재</h1>
        </div>

        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'reading' ? styles.active : ''}`}
            onClick={() => setActiveTab('reading')}
          >
            최근 본 작품
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'favorites' ? styles.active : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            선호작
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.gridContainer}>
            {activeTab === 'reading' && readingList.map(item => (
              <div key={item.novel.id} className={styles.libraryItem}>
                <NovelCard novel={item.novel} />
                <div className={styles.progress}>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${Math.max(5, (item.progress.episodeIndex + 1) / item.novel.episodes.length * 100)}%` }} />
                  </div>
                  <div className={styles.progressText}>
                    최근 읽은 화: {item.progress.episodeIndex + 1}화
                  </div>
                </div>
              </div>
            ))}
            
            {activeTab === 'favorites' && favoriteList.map(novel => (
              <div key={novel.id} className={styles.libraryItem}>
                <NovelCard novel={novel} />
              </div>
            ))}

            {activeTab === 'reading' && readingList.length === 0 && (
              <div className={styles.emptyState}>
                최근 읽은 작품이 없습니다.
              </div>
            )}
            
            {activeTab === 'favorites' && favoriteList.length === 0 && (
              <div className={styles.emptyState}>
                선호작으로 등록한 작품이 없습니다.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Library;
