import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import IconWrapper from './components/IconWrapper';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import AssistantPage from './pages/AssistantPage';
import JobCardsPage from './pages/JobCardsPage';
import AdSetPage from './pages/AdSetPage';
import AnalysisPage from './pages/AnalysisPage';
import ChatPage from './pages/ChatPage';
import LandingPage from './pages/LandingPage';
import Popups1 from './components/Popups/Popups1';
import Popups2 from './components/Popups/Popups2';
import Popups3 from './components/Popups/Popups3';
import Blog from './pages/Blog';
import AboutUs from './pages/AboutUs';
import ArticlePage from './pages/Articlepage';
import Career from './pages/Career';
import RoleDetail from './components/Career/RoleDetail';
import SchedulingPage from './pages/SchedulingPage';
import IntegrationsPage from './pages/IntegrationsPage';
import CustomersPage from './pages/CustomersPage';
import CustomerDetailPage from './pages/CustomerDetailPage';
import Documents from './pages/Documents';
import DataUsage from './pages/DataUsage';
import CrptoPage from './pages/CrptoPage';
import DashadminPage from './pages/DashadminPage';
import ApplyPage from './pages/ApplyPage';


function PageLayout({
  children,
  showSidebar,
  showFloatingSidebarToggle = true,
  floatingSidebarTogglePosition = 'left',
  showSidebarToggle = true,
}) {
  // Starts closed on every screen size; the hamburger opens it.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!showSidebar) return undefined;

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const syncSidebarWithViewport = () => {
      setIsSidebarOpen(false);
    };

    desktopQuery.addEventListener('change', syncSidebarWithViewport);
    return () => desktopQuery.removeEventListener('change', syncSidebarWithViewport);
  }, [showSidebar]);

  const toggleSidebar = () => {
    setIsSidebarOpen((previousState) => !previousState);
  };

  const content =
    typeof children === 'function'
      ? children({
          openSidebar: () => setIsSidebarOpen(true),
          toggleSidebar,
        })
      : children;

  return (
    <div className="flex min-h-[100dvh]">
      {showSidebar && (
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onToggle={toggleSidebar}
          showToggle={showSidebarToggle}
        />
      )}

      <main
        className="relative min-w-0 flex-1"
        style={{
          '--sidebar-center-offset':
            showSidebar && isSidebarOpen ? '160px' : '0px',
          '--sidebar-width-offset':
            showSidebar && isSidebarOpen ? '320px' : '0px',
          '--desktop-content-padding': '0px',
          // room the desktop top bars leave for the floating hamburger
          '--desktop-toggle-space':
            showSidebar && showFloatingSidebarToggle && !isSidebarOpen ? '64px' : '0px',
          '--desktop-input-width':
            showSidebar && isSidebarOpen
              ? 'calc(100% - 320px - 160px)'
              : 'calc(100% - 256px)',
        }}
      >
        {showSidebar && showFloatingSidebarToggle && !isSidebarOpen && (
          <div
            className={`fixed top-4 z-30 ${
              floatingSidebarTogglePosition === 'right'
                ? 'right-4 md:right-6'
                : 'left-4 md:left-6'
            } ${floatingSidebarTogglePosition === 'right' ? 'hidden md:block' : ''}`}
          >
            <IconWrapper variant="plain" onClick={toggleSidebar} aria-label="Open sidebar">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </IconWrapper>
          </div>
        )}
        {content}
      </main>
    </div>
  );
}

export default function App() {
   const navigate = useNavigate();
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PageLayout showSidebar>
            <HomePage />
          </PageLayout>
        }
      />
      <Route
        path="/topics/:topicId"
        element={
          <PageLayout showSidebar={true}>
            <TopicPage />
          </PageLayout>
        }
      />
      <Route
        path="/assistant"
        element={
          <PageLayout
            showSidebar
            showFloatingSidebarToggle={false}
            showSidebarToggle={false}
          >
            {({ toggleSidebar }) => (
              <AssistantPage onMenuClick={toggleSidebar} />
            )}
          </PageLayout>
        }
      />
      <Route
        path="/job-cards"
        element={
          <PageLayout showSidebar={false}>
            <JobCardsPage />
          </PageLayout>
        }
      />
      <Route path="/ads" element={<AdSetPage />} />
      <Route path="/analysis" element={<AnalysisPage/>} />
      <Route path="/pop1" element={<Popups1/>} />
      <Route path="/pop2" element={<Popups2/>} />
      <Route path="/apply" element={<ApplyPage/>} />
      <Route path="/pop3" element={<Popups3/>} />
       <Route path="/landing" element={<LandingPage/>} />
      <Route path="/newchat" element={<ChatPage onClose={() => navigate('/')} />} />
        <Route path='/blog' element={<Blog />}/>
        <Route path='/Aboutus' element={<AboutUs/>}/>
        <Route path='/Instegration' element={<IntegrationsPage/>}/>
        <Route path='/PageDetails' element={<ArticlePage/>}/>
         <Route path='/Customers' element={<CustomersPage/>}/>
         <Route path='/Calender' element={<SchedulingPage/>}/>
          <Route path="/customer-detail" element={<CustomerDetailPage />} />
         <Route path='/Career' element={<Career/>}/>
         <Route path='/usage' element={<DataUsage/>}/>
         <Route path='/crpto' element={<CrptoPage/>}/>
          <Route path='/Docs' element={<Documents/>}/>
      <Route path="*" element={<Navigate to="/" replace />} />
       <Route path="/careers/:slug" element={<RoleDetail/>} />
 <Route path='/dashboards' element={<DashadminPage showNav={false}/>}/>
    </Routes>
  );
}
