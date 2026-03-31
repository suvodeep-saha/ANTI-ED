import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import StudyRoom from './pages/StudyRoom';
import QuizPage from './pages/QuizPage';
import GamifiedLearning from './pages/GamifiedLearning';
import PdfUpload from './pages/PdfUpload';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Wishlist from './pages/Wishlist';
import HelpCenter from './pages/HelpCenter';
import AiAssistant from './pages/AiAssistant';

function Layout() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/study-room" element={<StudyRoom />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/gamified" element={<GamifiedLearning />} />
          <Route path="/upload" element={<PdfUpload />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/ai-assistant" element={<AiAssistant />} />
        </Routes>
      </main>
      {isLanding && <Footer />}
    </div>
  );
}



function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout />
      </Router>
    </ThemeProvider>
  );
}

export default App;
