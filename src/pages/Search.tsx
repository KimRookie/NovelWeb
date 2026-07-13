import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_NOVELS } from '../data/mock';
import NovelCard from '../components/NovelCard';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = MOCK_NOVELS.filter(novel => 
    novel.title.toLowerCase().includes(query.toLowerCase()) || 
    novel.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container" style={{ padding: '40px 20px', minHeight: 'calc(100vh - 64px)' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '32px' }}>
        <span className="text-accent">'{query}'</span> 검색 결과 
        <span style={{ fontSize: '18px', color: 'var(--text-tertiary)', marginLeft: '12px' }}>총 {results.length}건</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '32px 24px' }}>
        {results.map(novel => (
          <NovelCard key={novel.id} novel={novel} orientation="vertical" />
        ))}
        {results.length === 0 && (
          <div style={{ padding: '80px', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-tertiary)' }}>
            검색 결과가 없습니다. 다른 검색어를 입력해보세요.
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
