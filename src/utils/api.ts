const BASE_URL = 'https://backend-articel-project.vercel.app/api';

export const api = {
  async post<T>(endpoint: string, data: any): Promise<T> {
    console.log('Making POST request to:', `${BASE_URL}${endpoint}`, 'with data:', data);
    
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    console.log('Response status:', response.status);
    const responseData = await response.json();
    console.log('Response data:', responseData);
    
    if (!response.ok) {
      throw new Error(responseData.message || `HTTP error! status: ${response.status}`);
    }
    
    return responseData;
  },

  async get<T>(endpoint: string, token?: string): Promise<T> {
    console.log('Making GET request to:', `${BASE_URL}${endpoint}`);
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers,
    });
    
    console.log('GET Response status:', response.status);
    const responseData = await response.json();
    console.log('GET Response data:', responseData);
    
    if (!response.ok) {
      throw new Error(responseData.message || `HTTP error! status: ${response.status}`);
    }
    
    return responseData;
  },
};

export const authAPI = {
  login: (email: string, password: string, role: 'admin' | 'user') =>
    api.post('/login', { email, password, role }),
  
  register: (email: string, password: string, role: 'admin' | 'user', name?: string) =>
    api.post('/register', { email, password, role, name }),
};

export const dashboardAPI = {
  getAdminDashboard: (token: string) =>
    api.get('/api/admin', token),
  
  getUserDashboard: (token: string) =>
    api.get('/api/users', token),
};

export const articlesAPI = {
  getAdminArticles: (token: string) =>
    api.get('/api/admin/articles', token),
  
  getUserArticles: (token: string) =>
    api.get('/api/users/articles', token),
};