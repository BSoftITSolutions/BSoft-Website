import './App.css'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import ScrollToTop from './components/ui/ScrollToTop';
import Homepage from './pages/Home'
import ServicesPage from './pages/Services'
import AboutUsPage from './pages/Aboutus'
import ContactPage from './pages/Contact'
import ProjectPage from './pages/Project'
import Header from './pages/Header'
import Waves from './pages/Waves'
import Footer from './pages/Footer'
import PaymentButton from './components/ui/PaymentButton'

function App() {
  const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Waves />
        <Footer />
        <PaymentButton />
      </div>
    )
  }
  return (
    <BrowserRouter>
    <ScrollToTop />
        <Routes>
          <Route path="/" element={<DashboardLayout><Homepage /></DashboardLayout>} />
          <Route path="/services" element={<DashboardLayout><ServicesPage /></DashboardLayout>} />
          <Route path="/about-us" element={<DashboardLayout><AboutUsPage/></DashboardLayout>}/>
          <Route path="/contact" element={<DashboardLayout><ContactPage/></DashboardLayout>}/>
          <Route path="/projects" element={<DashboardLayout><ProjectPage/></DashboardLayout>}/>
        </Routes>
    </BrowserRouter>
  );
}


export default App;
