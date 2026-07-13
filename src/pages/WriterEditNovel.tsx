import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { saveMyNovel, getMyNovels } from '../data/store';
import type { Novel, Genre } from '../data/mock';
import styles from './WriterEditNovel.module.css';

const GENRES: Genre[] = ['판타지', '무협', '현대판타지', '로맨스', '로판', 'BL', '대체역사'];

const WriterEditNovel: React.FC = () => {
  const { novelId } = useParams<{ novelId: string }>();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<Genre>('판타지');
  const [existingNovel, setExistingNovel] = useState<Novel | null>(null);

  useEffect(() => {
    if (novelId) {
      const novels = getMyNovels();
      const novel = novels.find(n => n.id === novelId);
      if (novel) {
        setExistingNovel(novel);
        setTitle(novel.title);
        setSynopsis(novel.synopsis);
        setCoverUrl(novel.coverUrl);
        if (novel.genres && novel.genres.length > 0) {
          setSelectedGenre(novel.genres[0]);
        }
      }
    }
  }, [novelId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert('제목을 입력해주세요.');

    const newNovel: Novel = existingNovel ? {
      ...existingNovel,
      title,
      synopsis,
      coverUrl,
      genres: [selectedGenre],
    } : {
      id: `my-novel-${Date.now()}`,
      title,
      author: '신인 작가',
      coverUrl,
      synopsis,
      genres: [selectedGenre],
      status: '신작',
      views: 0,
      likes: 0,
      rating: 0,
      episodes: [],
      isAdult: false,
      isExclusive: true,
    };

    saveMyNovel(newNovel);
    navigate('/writer');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{existingNovel ? '작품 정보 수정' : '새 작품 만들기'}</h1>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label>작품 제목</label>
          <input 
            type="text" 
            placeholder="예: 나 혼자만 레벨업" 
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>작품 소개 (시놉시스)</label>
          <textarea 
            placeholder="독자들을 사로잡을 흥미로운 소개글을 작성해보세요."
            rows={5}
            value={synopsis}
            onChange={e => setSynopsis(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>장르 선택</label>
          <div className={styles.genreGrid}>
            {GENRES.map(genre => (
              <button
                type="button"
                key={genre}
                className={`${styles.genreBtn} ${selectedGenre === genre ? styles.active : ''}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>표지 이미지 URL (선택사항)</label>
          <input 
            type="text" 
            placeholder="https://example.com/image.jpg (실제 이미지 파일 업로드는 미지원)" 
            value={coverUrl}
            onChange={e => setCoverUrl(e.target.value)}
          />
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={() => navigate(-1)}>취소</button>
          <button type="submit" className={styles.submitBtn}>{existingNovel ? '수정 완료' : '작품 생성 완료'}</button>
        </div>
      </form>
    </div>
  );
};

export default WriterEditNovel;
