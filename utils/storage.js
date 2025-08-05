const StorageUtils = {
  // User management
  saveUser: (user) => {
    try {
      localStorage.setItem('promptyoo_current_user', JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  },

  getUser: () => {
    try {
      const user = localStorage.getItem('promptyoo_current_user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Failed to get user:', error);
      return null;
    }
  },

  clearUser: () => {
    try {
      localStorage.removeItem('promptyoo_current_user');
    } catch (error) {
      console.error('Failed to clear user:', error);
    }
  },

  // History management
  saveHistory: (history) => {
    try {
      const user = StorageUtils.getUser();
      if (user) {
        localStorage.setItem(`promptyoo_history_${user.id}`, JSON.stringify(history));
      }
    } catch (error) {
      console.error('Failed to save history:', error);
    }
  },

  getHistory: () => {
    try {
      const user = StorageUtils.getUser();
      if (user) {
        const history = localStorage.getItem(`promptyoo_history_${user.id}`);
        return history ? JSON.parse(history) : [];
      }
      return [];
    } catch (error) {
      console.error('Failed to get history:', error);
      return [];
    }
  },

  clearHistory: () => {
    try {
      const user = StorageUtils.getUser();
      if (user) {
        localStorage.removeItem(`promptyoo_history_${user.id}`);
      }
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  },

  // Settings
  saveLanguage: (language) => {
    try {
      localStorage.setItem('promptyoo_language', language);
    } catch (error) {
      console.error('Failed to save language:', error);
    }
  },

  getLanguage: () => {
    try {
      return localStorage.getItem('promptyoo_language') || 'en';
    } catch (error) {
      console.error('Failed to get language:', error);
      return 'en';
    }
  },

  saveTheme: (theme) => {
    try {
      localStorage.setItem('promptyoo_theme', theme);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  },

  getTheme: () => {
    try {
      return localStorage.getItem('promptyoo_theme') || 'light';
    } catch (error) {
      console.error('Failed to get theme:', error);
      return 'light';
    }
  }
};