function Sidebar({ 
  user, 
  history, 
  selectedHistoryId, 
  onNewOptimization, 
  onHistorySelect, 
  onHistoryDelete, 
  onHistoryEdit,
  onAuthClick, 
  onProfileClick, 
  onLogout, 
  t 
}) {
  try {
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [editTitle, setEditTitle] = React.useState('');
    const [deleteConfirm, setDeleteConfirm] = React.useState(null);

    const handleEditStart = (item) => {
      setEditingId(item.id);
      setEditTitle(item.title);
    };

    const handleEditConfirm = () => {
      if (editTitle.trim()) {
        onHistoryEdit(editingId, editTitle.trim());
      }
      setEditingId(null);
      setEditTitle('');
    };

    const handleDeleteConfirm = (item) => {
      setDeleteConfirm(item);
    };

    return (
      <div className="sidebar" data-name="sidebar" data-file="components/Sidebar.js">
        <div className="p-4 border-b border-[var(--border-color)]">
          <h1 className="text-xl font-bold text-[var(--text-primary)] mb-4">Promptyoo-1</h1>
          <button 
            onClick={onNewOptimization}
            className="btn-primary w-full"
          >
            {t('newOptimization')}
          </button>
        </div>

        <div className="flex-1 p-4">
          <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-3">
            {history.length > 0 ? t('today') : t('noHistoryYet')}
          </h3>
          <div className="space-y-1">
            {history.map((item) => (
              <div
                key={item.id}
                className={`history-item group ${selectedHistoryId === item.id ? 'selected' : ''}`}
                onClick={() => onHistorySelect(item)}
                title={item.title.length > 16 ? item.title.substring(0, 30) : ''}
              >
                {editingId === item.id ? (
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleEditConfirm()}
                    onBlur={handleEditConfirm}
                    className="flex-1 bg-transparent border-none outline-none text-sm"
                    autoFocus
                  />
                ) : (
                  <span className="flex-1 truncate text-sm">
                    {item.title.length > 16 ? item.title.substring(0, 16) + '...' : item.title}
                  </span>
                )}
                <div className="hidden group-hover:flex items-center space-x-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditStart(item);
                    }}
                    className="p-1 hover:bg-[var(--bg-secondary)] rounded"
                  >
                    <div className="icon-edit text-xs text-[var(--text-secondary)]"></div>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteConfirm(item);
                    }}
                    className="p-1 hover:bg-red-100 rounded"
                  >
                    <div className="icon-trash-2 text-xs text-red-500"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-[var(--border-color)]">
          {user ? (
            <div className="relative">
              <div 
                className="flex items-center space-x-3 cursor-pointer hover:bg-[var(--bg-primary)] p-2 rounded-md"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <img 
                  src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'}
                  alt="Avatar"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm text-[var(--text-primary)]">{t('myProfile')}</span>
              </div>
              {showProfileMenu && (
                <div className="absolute bottom-full left-0 w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-md shadow-lg mb-2">
                  <div className="p-2 border-b border-[var(--border-color)] text-sm font-medium">
                    {user.username}
                  </div>
                  <button 
                    onClick={() => {
                      onProfileClick();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 py-2 text-sm hover:bg-[var(--bg-secondary)]"
                  >
                    {t('settings')}
                  </button>
                  <button 
                    onClick={() => {
                      onLogout();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 py-2 text-sm hover:bg-[var(--bg-secondary)]"
                  >
                    {t('logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex space-x-2">
              <button 
                onClick={() => onAuthClick('signin')}
                className="btn-secondary flex-1 text-sm"
              >
                {t('signIn')}
              </button>
              <button 
                onClick={() => onAuthClick('signup')}
                className="btn-secondary flex-1 text-sm"
              >
                {t('signUp')}
              </button>
            </div>
          )}
        </div>

        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[var(--bg-primary)] rounded-lg p-6 max-w-sm w-full mx-4">
              <h3 className="text-lg font-bold mb-2">{t('confirmDelete')}</h3>
              <p className="text-[var(--text-secondary)] mb-4">{deleteConfirm.title}</p>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setDeleteConfirm(null)}
                  className="btn-secondary flex-1"
                >
                  {t('cancel')}
                </button>
                <button 
                  onClick={() => {
                    onHistoryDelete(deleteConfirm.id);
                    setDeleteConfirm(null);
                  }}
                  className="btn-primary flex-1 bg-red-500 hover:bg-red-600"
                >
                  {t('delete')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}