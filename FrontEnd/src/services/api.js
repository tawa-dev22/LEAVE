const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Note: This API service works with both Laravel and Express.js backends
// The endpoints are the same, just make sure VITE_API_URL points to the correct backend

// Helper function to get auth token from localStorage
const getAuthToken = () => {
  const user = localStorage.getItem('user');
  if (user) {
    const userData = JSON.parse(user);
    return userData.token;
  }
  return null;
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  // Remove Content-Type for FormData
  if (options.body instanceof FormData) {
    delete config.headers['Content-Type'];
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    const data = await response.json();
    
    if (!response.ok) {
      // Handle validation errors
      if (data.errors) {
        const errorMessages = Object.values(data.errors).flat();
        throw new Error(errorMessages.join(', ') || data.message || 'An error occurred');
      }
      throw new Error(data.message || 'An error occurred');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  login: async (ecnumber, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ ecnumber, password }),
    });
  },
  
  register: async (userData) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
  
  logout: async () => {
    return apiRequest('/auth/logout', {
      method: 'POST',
    });
  },
  
  me: async () => {
    return apiRequest('/auth/me');
  },
};

// Leave API
export const leaveAPI = {
  apply: async (leaveData) => {
    const formData = new FormData();
    formData.append('leave_type', leaveData.leaveType);
    formData.append('start_date', leaveData.startDate);
    formData.append('end_date', leaveData.endDate);
    formData.append('reason', leaveData.reason);
    if (leaveData.attachment) {
      formData.append('attachment', leaveData.attachment);
    }

    return apiRequest('/leaves', {
      method: 'POST',
      body: formData,
    });
  },
  
  getHistory: async () => {
    return apiRequest('/leaves');
  },
  
  getPending: async () => {
    return apiRequest('/leaves/pending');
  },
  
  getDetails: async (id) => {
    return apiRequest(`/leaves/${id}`);
  },
  
  approveReject: async (id, status, remarks) => {
    return apiRequest(`/leaves/${id}/approve-reject`, {
      method: 'PATCH',
      body: JSON.stringify({ status, supervisor_remarks: remarks }),
    });
  },
  
  cancel: async (id) => {
    return apiRequest(`/leaves/${id}`, {
      method: 'DELETE',
    });
  },
};

// Leave Balance API
export const leaveBalanceAPI = {
  getAll: async (year = null) => {
    const params = year ? `?year=${year}` : '';
    return apiRequest(`/leave-balances${params}`);
  },
  
  getByType: async (leaveType, year = null) => {
    const params = year ? `?year=${year}` : '';
    return apiRequest(`/leave-balances/${leaveType}${params}`);
  },
};

// User API (Admin only)
export const userAPI = {
  getAll: async () => {
    return apiRequest('/users');
  },
  
  create: async (userData) => {
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
  
  update: async (id, userData) => {
    return apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
  
  delete: async (id) => {
    return apiRequest(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};
