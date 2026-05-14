import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabaseClient';
import BottomNav from './components/layout/BottomNav';
import Dashboard from './pages/Dashboard';
import Stats from './pages/Stats';
import Settings from './pages/Settings';
import Auth from './pages/Auth';
import { LogOut } from 'lucide-react';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="w-8 h-8 border-4 border-neon-green border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <Router>
      <div className="flex min-h-screen bg-background text-white flex-col md:flex-row relative">
        <BottomNav />
        <button 
          onClick={() => supabase.auth.signOut()}
          className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-2 text-gray-500 hover:text-neon-pink transition-colors"
          title="Sign Out"
        >
          <LogOut className="w-5 h-5" />
        </button>
        <main className="flex-1 overflow-y-auto pb-24 md:pb-0 px-5 py-8 max-w-6xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
