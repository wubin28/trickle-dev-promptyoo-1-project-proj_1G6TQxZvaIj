function ProfileModal({ user, onClose, onUpdate, t }) {
  try {
    const [formData, setFormData] = React.useState({
      avatar: user?.avatar || '',
      newPassword: '',
      confirmPassword: ''
    });
    const [error, setError] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('');

      if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
        setError(t('passwordMismatch'));
        return;
      }

      const updatedUser = {
        ...user,
        avatar: formData.avatar || user.avatar,
        ...(formData.newPassword && { password: formData.newPassword })
      };

      const existingUsers = JSON.parse(localStorage.getItem('promptyoo_users') || '[]');
      const updatedUsers = existingUsers.map(u => 
        u.id === user.id ? updatedUser : u
      );
      localStorage.setItem('promptyoo_users', JSON.stringify(updatedUsers));
      
      onUpdate(updatedUser);
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-name="profile-modal" data-file="components/ProfileModal.js">
        <div className="bg-[var(--bg-primary)] rounded-lg p-6 w-full max-w-md mx-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
            {t('settings')}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                {t('avatar')}
              </label>
              <input
                type="url"
                value={formData.avatar}
                onChange={(e) => setFormData({...formData, avatar: e.target.value})}
                placeholder="https://example.com/avatar.jpg"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                {t('newPassword')}
              </label>
              <input
                type="password"
                value={formData.newPassword}
                onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                className="input-field"
                placeholder={t('leaveEmptyToKeepCurrent')}
              />
            </div>

            {formData.newPassword && (
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                  {t('confirmPassword')}
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="input-field"
                  required
                />
              </div>
            )}

            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}

            <div className="flex space-x-3">
              <button 
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                {t('cancel')}
              </button>
              <button 
                type="submit"
                className="btn-primary flex-1"
              >
                {t('save')}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProfileModal component error:', error);
    return null;
  }
}