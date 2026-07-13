import React, { useState } from 'react';
import { MOCK_NOVELS } from '../data/mock';
import type { Genre } from '../data/mock';
import NovelCard from '../components/NovelCard';

const Ranking: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'realtime' | 'daily' | 'weekly'>('realtime');
  const [selectedGenre, setSelectedGenre] = useState<Genre | '전체'>('전체');
  
  const GENRES: (Genre | '전체')[] = ['전체', '판타지', '무협', '현대판타지', '로맨스', '로판', '대체역사', 'BL'];

  // Sorting logic based on tab
  const getRankedNovels = () => {
    let base = [...MOCK_NOVELS];
    if (selectedGenre !== '전체') {
      base = base.filter(n => n.genres.includes(selectedGenre as Genre));
    }
    
    if (activeTab === 'realtime') {
      return base.sort((a, b) => b.views - a.views); // Mock realtime by total views
    } else if (activeTab === 'daily') {
      return base.sort((a, b) => b.likes - a.likes); // Mock daily by likes
    } else {
      return base.sort((a, b) => b.rating - a.rating); // Mock weekly by rating
    }
  };

  const rankedNovels = getRankedNovels();

  return (
    <div className="container" style={{ padding: '40px 20px', minHeight: 'calc(100vh - 64px)' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '32px' }}>랭킹</h1>
      
      <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid var(--border-color)', marginBottom: '24px' }}>
        {[
          { id: 'realtime', label: '실시간' },
          { id: 'daily', label: '일간' },
          { id: 'weekly', label: '주간' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              padding: '16px 0',
              fontSize: '18px',
              fontWeight: 600,
              color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              borderBottom: activeTab === tab.id ? '3px solid var(--accent-color)' : '3px solid transparent'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
        {GENRES.map(genre => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 600,
              backgroundColor: selectedGenre === genre ? 'var(--text-primary)' : 'var(--bg-secondary)',
              color: selectedGenre === genre ? 'var(--bg-color)' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)'
            }}
          >
            {genre}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '32px 24px' }}>
        {rankedNovels.map((novel, idx) => (
          <NovelCard key={novel.id} novel={novel} rank={idx + 1} orientation="vertical" />
        ))}
        {rankedNovels.length === 0 && (
          <div style={{ padding: '60px', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-tertiary)' }}>
            해당 조건의 작품이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

export default Ranking;
