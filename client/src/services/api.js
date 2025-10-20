const API_URL = 'http://localhost:5000/api';

class ApiService {
  /**
   * Get token from localStorage
   */
  static getToken() {
    return localStorage.getItem('token');
  }

  /**
   * Set token in localStorage
   */
  static setToken(token) {
    localStorage.setItem('token', token);
  }

  /**
   * Remove token from localStorage
   */
  static removeToken() {
    localStorage.removeItem('token');
  }

  /**
   * Get user data from localStorage
   */
  static getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * Set user data in localStorage
   */
  static setUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  /**
   * Remove user data from localStorage
   */
  static removeUser() {
    localStorage.removeItem('user');
  }

  /**
   * Make API request with auth header
   */
  static async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  }

  /**
   * Login user
   */
  static async login(email, password) {
    const data = await this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (data.success) {
      this.setToken(data.token);
      this.setUser(data.user);
    }

    return data;
  }

  /**
   * Register user
   */
  static async register(email, password) {
    const data = await this.request('/users/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (data.success) {
      this.setToken(data.token);
      this.setUser(data.user);
    }

    return data;
  }

  /**
   * Get user profile
   */
  static async getProfile() {
    return await this.request('/users/profile');
  }

  /**
   * Logout user
   */
  static logout() {
    this.removeToken();
    this.removeUser();
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated() {
    return !!this.getToken();
  }
}

export default ApiService;
