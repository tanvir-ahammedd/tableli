import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home/Home';
import AllChefs from './pages/AllChefs/AllChefs';
import BrowseChefs from './pages/BrowseChefs/BrowseChefs';
import HowItWorks from './pages/HowItWorks/HowItWorks';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#FAFAFA]">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/all-chefs" element={<AllChefs />} />
            <Route path="/browse-chefs" element={<BrowseChefs />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;