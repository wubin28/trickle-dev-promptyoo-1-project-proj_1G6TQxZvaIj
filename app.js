class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Something went wrong</h1>
            <p className="text-[var(--text-secondary)] mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [user, setUser] = React.useState(null);
    const [currentPrompt, setCurrentPrompt] = React.useState('');
    const [optimizedPrompt, setOptimizedPrompt] = React.useState('');
    const [isOptimizing, setIsOptimizing] = React.useState(false);
    const [history, setHistory] = React.useState([]);
    const [selectedHistoryId, setSelectedHistoryId] = React.useState(null);
    const [showAuthModal, setShowAuthModal] = React.useState(false);
    const [authMode, setAuthMode] = React.useState('signin');
    const [showProfileModal, setShowProfileModal] = React.useState(false);
    const [language, setLanguage] = React.useState('en');
    const [theme, setTheme] = React.useState('light');

    React.useEffect(() => {
      const savedUser = StorageUtils.getUser();
      const savedHistory = StorageUtils.getHistory();
      const savedLanguage = StorageUtils.getLanguage();
      const savedTheme = StorageUtils.getTheme();
      
      if (savedUser) setUser(savedUser);
      if (savedHistory) setHistory(savedHistory);
      if (savedLanguage) setLanguage(savedLanguage);
      if (savedTheme) {
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    }, []);

    const t = (key) => Translations[language][key] || key;

    return (
      <div className="min-h-screen flex bg-[var(--bg-primary)]" data-name="app" data-file="app.js">
        <Sidebar 
          user={user}
          history={history}
          selectedHistoryId={selectedHistoryId}
          onNewOptimization={() => {
            setCurrentPrompt('');
            setOptimizedPrompt('');
            setSelectedHistoryId(null);
          }}
          onHistorySelect={(item) => {
            setCurrentPrompt(item.originalPrompt);
            setOptimizedPrompt(item.optimizedPrompt);
            setSelectedHistoryId(item.id);
          }}
          onHistoryDelete={(id) => {
            const newHistory = history.filter(h => h.id !== id);
            setHistory(newHistory);
            StorageUtils.saveHistory(newHistory);
            if (selectedHistoryId === id) {
              setCurrentPrompt('');
              setOptimizedPrompt('');
              setSelectedHistoryId(null);
            }
          }}
          onHistoryEdit={(id, newTitle) => {
            const newHistory = history.map(h => 
              h.id === id ? { ...h, title: newTitle } : h
            );
            setHistory(newHistory);
            StorageUtils.saveHistory(newHistory);
          }}
          onAuthClick={(mode) => {
            setAuthMode(mode);
            setShowAuthModal(true);
          }}
          onProfileClick={() => setShowProfileModal(true)}
          onLogout={() => {
            setUser(null);
            setHistory([]);
            StorageUtils.clearUser();
            StorageUtils.clearHistory();
          }}
          t={t}
        />
        
        <MainContent 
          currentPrompt={currentPrompt}
          optimizedPrompt={optimizedPrompt}
          isOptimizing={isOptimizing}
          selectedHistoryId={selectedHistoryId}
          language={language}
          theme={theme}
          onPromptChange={setCurrentPrompt}
          onOptimize={async () => {
            if (!currentPrompt.trim()) return;
            
            setIsOptimizing(true);
            try {
              const result = await PromptOptimizer.optimize(currentPrompt);
              setOptimizedPrompt(result);
              
              if (user) {
                const newHistoryItem = {
                  id: Date.now().toString(),
                  title: currentPrompt.length > 30 ? currentPrompt.substring(0, 30) : currentPrompt,
                  originalPrompt: currentPrompt,
                  optimizedPrompt: result,
                  timestamp: new Date().toISOString()
                };
                const newHistory = [newHistoryItem, ...history];
                setHistory(newHistory);
                StorageUtils.saveHistory(newHistory);
              }
            } catch (error) {
              console.error('Optimization failed:', error);
            }
            setIsOptimizing(false);
          }}
          onLanguageToggle={() => {
            const newLang = language === 'en' ? 'zh' : 'en';
            setLanguage(newLang);
            StorageUtils.saveLanguage(newLang);
          }}
          onThemeToggle={() => {
            const newTheme = theme === 'light' ? 'dark' : 'light';
            setTheme(newTheme);
            document.documentElement.setAttribute('data-theme', newTheme);
            StorageUtils.saveTheme(newTheme);
          }}
          t={t}
        />

        {showAuthModal && (
          <AuthModal 
            mode={authMode}
            onClose={() => setShowAuthModal(false)}
            onSuccess={(userData) => {
              setUser(userData);
              setShowAuthModal(false);
              StorageUtils.saveUser(userData);
            }}
            onModeSwitch={(mode) => setAuthMode(mode)}
            t={t}
          />
        )}

        {showProfileModal && (
          <ProfileModal 
            user={user}
            onClose={() => setShowProfileModal(false)}
            onUpdate={(userData) => {
              setUser(userData);
              StorageUtils.saveUser(userData);
            }}
            t={t}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);