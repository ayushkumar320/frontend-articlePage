export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name?: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  status: 'published' | 'draft';
}

export interface DashboardData {
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  recentActivity: any[];
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'admin' | 'user') => Promise<boolean>;
  register: (email: string, password: string, role: 'admin' | 'user', name?: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}