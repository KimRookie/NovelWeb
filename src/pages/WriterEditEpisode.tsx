import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { saveMyEpisode, getMyNovels } from '../data/store';
import { ArrowLeft, Save, Send } from 'lucide-react';
import type { Episode } from '../data/mock';
import styles from './WriterEditEpisode.module.css';

const WriterEditEpisode: React.FC = () => {
  const { novelId, episodeId } = useParams<{ novelId: string, episodeId: string }>();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (novelId && episodeId) {
      const novels = getMyNovels();
      const novel = novels.find(n => n.id === novelId);
      if (novel) {
        const episode = novel.episodes.find(e => e.id === episodeId);
        if (episode) {
          setTitle(episode.title);
          setContent(episode.content);
        }
      }
    }
  }, [novelId, episodeId]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return alert('제목과 내용을 모두 입력해주세요.');
    if (!novelId) return alert('잘못된 접근입니다.');

    const newEpisode: Episode = {
      id: episodeId || `ep-${Date.now()}`,
      title,
      content,
      wordCount: content.replace(/\s/g, '').length,
      publishedAt: new Date().toISOString(),
      views: 0
    };

    saveMyEpisode(novelId, newEpisode);
    navigate('/writer');
  };

  return (
    <div className={styles.editorPage}>
      {/* Top Toolbar */}
      <div className={styles.toolbar}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          <span>나가기</span>
        </button>
        
        <div className={styles.wordCount}>
          공백 제외 <strong>{content.replace(/\s/g, '').length}</strong> 자
        </div>
        
        <div className={styles.actions}>
          <button type="button" className={styles.saveDraftBtn} onClick={() => alert('임시저장되었습니다.')}>
            <Save size={18} /> 임시저장
          </button>
          <button className={styles.publishBtn} onClick={handleSave}>
            <Send size={18} /> 발행하기
          </button>
        </div>
      </div>

      {/* Editor Area with distinct background/canvas separation */}
      <div className={styles.editorBackground}>
        <div className={styles.canvasContainer}>
          <input 
            type="text"
            className={styles.titleInput}
            placeholder="회차 제목을 입력하세요"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <hr className={styles.divider} />
          <textarea
            className={styles.contentInput}
            placeholder="본문 내용을 입력하세요.&#10;(여건상 이미지 삽입은 지원하지 않습니다)"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default WriterEditEpisode;
