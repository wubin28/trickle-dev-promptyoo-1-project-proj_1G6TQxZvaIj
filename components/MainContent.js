function MainContent({ 
  currentPrompt, 
  optimizedPrompt, 
  isOptimizing, 
  selectedHistoryId,
  language,
  theme,
  onPromptChange, 
  onOptimize, 
  onLanguageToggle, 
  onThemeToggle, 
  t 
}) {
  try {
    const [streamText, setStreamText] = React.useState('');
    const [showCopied, setShowCopied] = React.useState(false);

    React.useEffect(() => {
      if (isOptimizing) {
        setStreamText('');
      }
    }, [isOptimizing]);

    React.useEffect(() => {
      if (isOptimizing && optimizedPrompt) {
        let index = 0;
        const interval = setInterval(() => {
          if (index < optimizedPrompt.length) {
            setStreamText(optimizedPrompt.substring(0, index + 1));
            index++;
          } else {
            clearInterval(interval);
          }
        }, 20);
        return () => clearInterval(interval);
      } else {
        setStreamText(optimizedPrompt);
      }
    }, [optimizedPrompt, isOptimizing]);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(optimizedPrompt);
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 2000);
      } catch (error) {
        console.error('Failed to copy:', error);
      }
    };

    const displayText = streamText || (optimizedPrompt ? optimizedPrompt : t('optimizedPromptPlaceholder'));

    return (
      <div className="flex-1 flex flex-col" data-name="main-content" data-file="components/MainContent.js">
        <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('title')}</h1>
            <p className="text-[var(--text-secondary)] mt-1">{t('subtitle')}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={onLanguageToggle}
              className="p-2 hover:bg-[var(--bg-secondary)] rounded-md transition-colors"
              title={t('toggleLanguage')}
            >
              <div className="icon-languages text-xl text-[var(--text-secondary)]"></div>
            </button>
            <button 
              onClick={onThemeToggle}
              className="p-2 hover:bg-[var(--bg-secondary)] rounded-md transition-colors"
              title={t('toggleTheme')}
            >
              <div className={`icon-${theme === 'light' ? 'moon' : 'sun'} text-xl text-[var(--text-secondary)]`}></div>
            </button>
          </div>
        </div>

        <div className="flex-1 p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              {t('promptToOptimize')} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={currentPrompt}
              onChange={(e) => onPromptChange(e.target.value)}
              placeholder={t('promptPlaceholder')}
              className="input-field"
              disabled={selectedHistoryId !== null}
            />
          </div>

          <button 
            onClick={onOptimize}
            disabled={!currentPrompt.trim() || isOptimizing || selectedHistoryId !== null}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isOptimizing ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                <span>{t('optimizing')}</span>
              </div>
            ) : (
              t('optimizePrompt')
            )}
          </button>

          <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">{t('optimizedPrompt')}</h3>
              {optimizedPrompt && (
                <div className="relative">
                  <button 
                    onClick={handleCopy}
                    className="p-1 hover:bg-[var(--bg-primary)] rounded transition-colors"
                    title={t('copy')}
                  >
                    <div className="icon-copy text-sm text-[var(--text-secondary)]"></div>
                  </button>
                  {showCopied && (
                    <div className="absolute -top-8 right-0 bg-black text-white text-xs px-2 py-1 rounded">
                      {t('copied')}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="min-h-[120px] text-[var(--text-primary)] whitespace-pre-wrap">
              {displayText}
              {isOptimizing && (
                <span className="inline-block w-2 h-5 bg-[var(--text-primary)] animate-pulse ml-1"></span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('MainContent component error:', error);
    return null;
  }
}