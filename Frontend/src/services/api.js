import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8003/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
  withCredentials: true
});

// Fonction pour obtenir le cookie XSRF-TOKEN
const getXSRFToken = () => {
  const tokenCookie = document.cookie.split('; ').find(row => row.startsWith('XSRF-TOKEN='));
  return tokenCookie ? decodeURIComponent(tokenCookie.split('=')[1]) : null;
};

// Function to get a CSRF token
export const getCsrfToken = async () => {
  try {
    await axios.get('http://localhost:8003/sanctum/csrf-cookie', {
      withCredentials: true
    });
    return getXSRFToken();
  } catch (error) {
    console.error('Error fetching CSRF token:', error);
    return null;
  }
};

// Intercepteur pour ajouter le token d'authentification et XSRF token à chaque requête
api.interceptors.request.use(
  async config => {
    // Ajouter le token d'authentification
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    // Ajouter le token XSRF si disponible
    let xsrfToken = getXSRFToken();
    
    // If no token is present, try to get a fresh one
    if (!xsrfToken && (config.method === 'post' || config.method === 'put' || config.method === 'delete')) {
      xsrfToken = await getCsrfToken();
    }
    
    if (xsrfToken) {
      config.headers['X-XSRF-TOKEN'] = xsrfToken;
    }
    
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les réponses
api.interceptors.response.use(
  response => response,
  error => {
    // Gérer les erreurs 401 (non autorisé)
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export default api; 