import React from 'react';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import NovelDetail from './pages/NovelDetail';
import Reader from './pages/Reader';
import Library from './pages/Library';
import WriterDashboard from './pages/WriterDashboard';
import WriterEditNovel from './pages/WriterEditNovel';
import WriterEditEpisode from './pages/WriterEditEpisode';
import WriterNovelEpisodes from './pages/WriterNovelEpisodes';
import Ranking from './pages/Ranking';
import Search from './pages/Search';
import { getTheme } from './data/store';

const App = () => {
  useEffect(() => {
    const theme = getTheme();
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="ranking" element={<Ranking />} />
          <Route path="search" element={<Search />} />
          <Route path="novel/:id" element={<NovelDetail />} />

          <Route path="library" element={<Library />} />
          <Route path="writer" element={<WriterDashboard />} />
        </Route>
        <Route path="/reader/:novelId/:episodeId" element={<Reader />} />
        <Route path="/writer/novel/new" element={<WriterEditNovel />} />
        <Route path="/writer/episode/new/:novelId" element={<WriterEditEpisode />} />
        <Route path="/writer/episode/edit/:novelId/:episodeId" element={<WriterEditEpisode />} />
        <Route path="/writer/novel/:novelId/episodes" element={<WriterNovelEpisodes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
