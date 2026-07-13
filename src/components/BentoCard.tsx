import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Star } from 'lucide-react';
import type { Novel } from '../data/mock';
import styles from './BentoCard.module.css';

interface BentoCardProps {
  novel: Novel;
  size?: 'large' | 'wide' | 'standard' | 'tall';
  rank?: number;
}

const formatNumber = (num: number) => {
  if (num >= 10000) return (num / 10000).toFixed(1) + '만';
  if (num >= 1000) return (num / 1000).toFixed(1) + '천';
  return num.toString();
};

const BentoCard: React.FC<BentoCardProps> = ({ novel, size = 'standard', rank }) => {
  return (
    <Link to={`/novel/${novel.id}`} className={`${styles.bentoCard} ${styles[size]}`}>
      <img src={novel.coverUrl} alt={novel.title} className={styles.cover} loading="lazy" />
      <div className={styles.overlay} />
      
      {rank && <div className={styles.rankBadge}>{rank}</div>}
      
      <div className={styles.content}>
        <div className={styles.tags}>
          <span className={styles.genre}>{novel.genres[0]}</span>
          {novel.status === '신작' && <span className={styles.badgeNew}>NEW</span>}
        </div>
        
        <h3 className={styles.title}>{novel.title}</h3>
        
        {(size === 'large' || size === 'wide') && (
          <p className={styles.synopsis}>{novel.synopsis.split('\n')[0]}</p>
        )}
        
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <Users size={14} />
            <span>{formatNumber(novel.views)}</span>
          </div>
          <div className={styles.metaItem}>
            <Star size={14} className="text-accent" />
            <span>{novel.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BentoCard;
