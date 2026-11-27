import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'

import Background from './components/Background'
import Footer from './components/Footer'
import Nav from './components/Nav'
import About from './pages/About'
import ArticleDetail from './pages/ArticleDetail'
import Articles from './pages/Articles'
import Films from './pages/Films'
import Gallery from './pages/Gallery'
import Home from './pages/Home'

/**
 * 用 HashRouter：GitHub Pages 是纯静态托管，
 * hash 路由（/#/images）不需要任何 404 回退配置，子路径下也稳定。
 */
export default function App() {
  return (
    <HashRouter>
      <Background />
      <div className="relative z-10 min-h-screen font-sans text-ink">
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/images" element={<Gallery />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<ArticleDetail />} />
            <Route path="/films" element={<Films />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
