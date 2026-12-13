const KEY = 'home_token';

export const tokenStore = {
  get() {
    try {
      return sessionStorage.getItem(KEY);
    } catch {
      return null;
    }
  },

  set(token) {
    try {
      sessionStorage.setItem(KEY, token);
    } catch {
      // storage is blocked: the user will simply have to log in again after a refresh
    }
  },

  clear() {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      // nothing to clear
    }
  },
};