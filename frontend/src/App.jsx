/**
 * App Component.
 * Root component with routing and global providers.
 */

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Sun, Moon, Zap } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Interview from './pages/Interview';
import DSA from './pages/DSA';

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-30 backdrop-blur-xl"
      style={{
        background: 'rgba(10, 10, 15, 0.8)',
        borderBottom: '1px solid var(--color-border-subtle)'
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="p-1.5 rounded-lg" style={{
            background: 'linear-gradient(135deg, var(--color-brand-primary), var(--color-brand-secondary))'
          }}>
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">AlgoNova</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/interview" className="text-sm font-medium no-underline transition-colors hover:opacity-80"
            style={{ color: 'var(--color-content-secondary)' }}
          >
            Interview
          </Link>
          <Link to="/dsa" className="text-sm font-medium no-underline transition-colors hover:opacity-80"
            style={{ color: 'var(--color-content-secondary)' }}
          >
            DSA Practice
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-colors"
            style={{
              background: 'var(--color-glass)',
              border: '1px solid var(--color-border-subtle)'
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" style={{ color: 'var(--color-brand-warning)' }} />
            ) : (
              <Moon className="w-4 h-4" style={{ color: 'var(--color-brand-primary)' }} />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/dsa" element={<DSA />} />
          </Routes>
        </main>

        {/* Toast Notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--color-main-surface)',
              color: 'var(--color-content-primary)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
