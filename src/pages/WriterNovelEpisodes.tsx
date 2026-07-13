import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit3, ArrowLeft } from 'lucide-react';
import { getMyNovels, deleteMyEpisode, deleteMyNovel } from '../data/store';
import type { Novel } from '../data/mock';
import styles from './WriterNovelEpisodes.module.css';

const WriterNovelEpisodes: React.FC = () => {
  const { novelId } = useParams<{ novelId: string }>();
  const navigate = useNavigate();
  const [novel, setNovel] = useState<Novel | null>(null);

  useEffect(() => {
    const allNovels = getMyNovels();
    const found = allNovels.find(n => n.id === novelId);
    if (found) setNovel(found);
    else navigate('/writer'); // Fallback if not found
  }, [novelId, navigate]);

  if (!novel) return null;

  const handleDeleteNovel = () => {
    if (window.confirm('정말 이 작품과 모든 회차를 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.')) {
      deleteMyNovel(novel.id);
      navigate('/writer');
    }
  };

  const handleDeleteEpisode = (episodeId: string) => {
    if (window.confirm('정말 이 회차를 삭제하시겠습니까?')) {
      deleteMyEpisode(novel.id, episodeId);
      // Refresh local state
      const updatedNovels = getMyNovels();
      setNovel(updatedNovels.find(n => n.id === novel.id) || null);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/writer')}>
          <ArrowLeft size={20} />
          내 작품 관리로 돌아가기
        </button>
        <button className={styles.deleteNovelBtn} onClick={handleDeleteNovel}>
          작품 삭제
        </button>
      </div>

      <div className={styles.novelCard}>
        <div className={styles.coverWrapper}>
          {novel.coverUrl ? (
            <img src={novel.coverUrl} alt={novel.title} className={styles.cover} />
          ) : (
            <div className={styles.coverPlaceholder}>NO COVER</div>
          )}
        </div>
        
        <div className={styles.info}>
          <div className={styles.meta}>
            <span className={styles.genreBadge}>{novel.genres?.[0] || '장르 미상'}</span>
            <span className={styles.statusBadge}>{novel.status}</span>
          </div>
          <h1 className={styles.novelTitle}>{novel.title}</h1>
          <p className={styles.novelSynopsis}>{novel.synopsis}</p>
          
          <div className={styles.actions}>
            <Link to={`/writer/novel/edit/${novel.id}`} className={styles.editNovelBtn}>
              작품 정보 수정
            </Link> 
          </div>
        </div>
      </div>

      <div className={styles.episodesSection}>
        <div className={styles.episodesHeader}>
          <h2>연재 회차 <span>({novel.episodes.length}화)</span></h2>
          <Link to={`/writer/episode/new/${novel.id}`} className={styles.createBtn}>
            <Plus size={18} /> 새 회차 작성
          </Link>
        </div>

        {novel.episodes.length === 0 ? (
          <div className={styles.emptyState}>
            아직 작성된 회차가 없습니다. 새 회차를 작성해 보세요.
          </div>
        ) : (
          <div className={styles.episodesList}>
            {novel.episodes.map((ep, idx) => (
              <div key={ep.id} className={styles.episodeItem}>
                <div className={styles.epInfo}>
                  <div className={styles.epTitle}>{ep.title}</div>
                  <div className={styles.epMeta}>
                    <span>조회수 {ep.views}</span>
                    <span>공백제외 {ep.wordCount?.toLocaleString() || 0}자</span>
                    <span>{new Date(ep.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className={styles.epActions}>
                  <Link to={`/writer/episode/edit/${novel.id}/${ep.id}`} className={styles.actionBtn}>
                    <Edit3 size={18} />
                  </Link>
                  <button className={styles.actionBtnDanger} onClick={() => handleDeleteEpisode(ep.id)}>
                    <Trash2 size={18} />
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

export default WriterNovelEpisodes;
