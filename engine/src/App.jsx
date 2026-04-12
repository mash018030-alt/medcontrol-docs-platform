import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Article from './components/Article'
import NewsArticle from './components/NewsArticle'
import NewsHubPage from './components/news/NewsHubPage'
import DocsProductPickerPage from './components/dashboard/DocsProductPickerPage'
import DocsCloudHubPage from './components/dashboard/DocsCloudHubPage'
import DocsMobileHubPage from './components/dashboard/DocsMobileHubPage'
import ScenariosPlaceholderPage from './components/scenarios/ScenariosPlaceholderPage'
import PlatformHomePage from './components/platform/PlatformHomePage'
import SafeMobilePlaceholderPage from './components/platform/SafeMobilePlaceholderPage'
import SearchPage from './components/search/SearchPage'
import SectionPdfBundlePage from './components/SectionPdfBundlePage'
import './App.css'

export default function App() {
  return (
    <Routes>
      {/* pathless layout: оборачивает все страницы; catch-all * надёжнее :segment/* для RR 7 */}
      <Route element={<Layout />}>
        <Route index element={<PlatformHomePage />} />
        <Route path="safe-mobile" element={<SafeMobilePlaceholderPage />} />
        <Route path="documentation" element={<DocsProductPickerPage />} />
        <Route path="documentation/cloud" element={<DocsCloudHubPage />} />
        <Route path="documentation/mobile" element={<DocsMobileHubPage />} />
        <Route path="scenarios" element={<ScenariosPlaceholderPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="section-pdf-bundle" element={<SectionPdfBundlePage />} />
        <Route path="news" element={<NewsHubPage />} />
        <Route path="news/*" element={<NewsArticle />} />
        <Route path="*" element={<Article />} />
      </Route>
    </Routes>
  )
}
