function AuthModal({ mode, onClose, onSuccess, onModeSwitch, t }) {
  try {
    const [formData, setFormData] = React.useState({
      username: '',
      password: '',
      confirmPassword: ''
    });
    const [error, setError] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('');

      if (!formData.username.trim() || !formData.password.trim()) {
        setError(t('fillAllFields'));
        return;
      }

      if (mode === 'signup') {
        if (formData.password !== formData.confirmPassword) {
          setError(t('passwordMismatch'));
          return;
        }

        const existingUsers = JSON.parse(localStorage.getItem('promptyoo_users') || '[]');
        if (existingUsers.find(u => u.username === formData.username)) {
          setError(t('userExists'));
          return;
        }

        const newUser = {
          id: Date.now().toString(),
          username: formData.username,
          password: formData.password,
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
          createdAt: new Date().toISOString()
        };

        existingUsers.push(newUser);
        localStorage.setItem('promptyoo_users', JSON.stringify(existingUsers));
        onSuccess(newUser);
      } else {
        const existingUsers = JSON.parse(localStorage.getItem('promptyoo_users') || '[]');
        const user = existingUsers.find(u => 
          u.username === formData.username && u.password === formData.password
        );

        if (user) {
          onSuccess(user);
        } else {
          setError(t('invalidCredentials'));
        }
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-name="auth-modal" data-file="components/AuthModal.js">
        <div className="bg-[var(--bg-primary)] rounded-lg p-6 w-full max-w-md mx-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
            {mode === 'signin' ? t('signIn') : t('signUp')}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                {t('username')}
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                {t('password')}
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="input-field"
                required
              />
            </div>

            {mode === 'signup' && (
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
                {mode === 'signin' ? t('signIn') : t('signUp')}
              </button>
            </div>
          </form>

          <div className="mt-4 text-center">
            <button 
              onClick={() => onModeSwitch(mode === 'signin' ? 'signup' : 'signin')}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm"
            >
              {mode === 'signin' ? t('switchToSignUp') : t('switchToSignIn')}
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AuthModal component error:', error);
    return null;
  }
}
