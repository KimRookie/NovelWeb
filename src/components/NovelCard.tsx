import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Star } from 'lucide-react';
import type { Novel } from '../data/mock';
import styles from './NovelCard.module.css';

interface NovelCardProps {
  novel: Novel;
  rank?: number;
  orientation?: 'vertical' | 'horizontal';
}

const formatNumber = (num: number) => {
  if (num >= 10000) return (num / 10000).toFixed(1) + '만';
  if (num >= 1000) return (num / 1000).toFixed(1) + '천';
  return num.toString();
};

const NovelCard: React.FC<NovelCardProps> = ({ novel, rank, orientation = 'vertical' }) => {
  return (
    <Link to={`/novel/${novel.id}`} className={`${styles.card} ${styles[orientation]}`}>
      <div className={styles.coverWrapper}>
        <img src={novel.coverUrl} alt={novel.title} className={styles.cover} loading="lazy" />
        {rank && <div className={styles.rankBadge}>{rank}</div>}
        {novel.isAdult && <div className={styles.adultBadge}>19</div>}
        <div className={styles.badges}>
          {novel.isExclusive && <span className={styles.badgeExclusive}>독점</span>}
          {novel.status === '신작' && <span className={styles.badgeNew}>UP</span>}
          {novel.status === '완결' && <span className={styles.badgeEnd}>완결</span>}
        </div>
      </div>
      
      <div className={styles.info}>
        <div className={styles.meta}>
          <span className={styles.genre}>{novel.genres[0]}</span>
          <span className={styles.author}>{novel.author}</span>
        </div>
        
        <h3 className={`ellipsis ${styles.title}`}>{novel.title}</h3>
        
        {orientation === 'horizontal' && (
          <p className={`ellipsis-2 ${styles.synopsis}`}>{novel.synopsis}</p>
        )}
        
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <Users size={12} />
            <span>{formatNumber(novel.views)}</span>
          </div>
          <div className={styles.statItem}>
            <Star size={12} className="text-accent" />
            <span>{novel.rating.toFixed(1)}</span>
          </div>
          <div className={styles.statItem}>
            <span>총 {novel.episodes.length}화</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NovelCard;
