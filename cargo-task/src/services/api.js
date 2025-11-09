// API service for handling HTTP requests
const API_BASE_URL = '/api'; // Use relative path with Vite proxy

// Helper function for HTTP requests
const apiRequest = async (url, options = {}) => {
  try {
    // Ensure we have proper defaults
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Log the request for debugging
    console.log('API Request:', `${API_BASE_URL}${url}`, config);

    // Add a timeout to prevent hanging requests
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
    
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...config,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    console.log('API Response Status:', response.status);
    console.log('API Response Headers:', [...response.headers.entries()]);

    // Handle case where response is not JSON
    const contentType = response.headers.get('content-type');
    let data;
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
      console.log('API Response JSON Data:', data);
    } else {
      data = await response.text();
      console.log('API Response Text Data:', data);
    }

    if (!response.ok) {
      console.error('API Response Error:', { status: response.status, data });
      throw new Error(data.message || data || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout. Please try again.');
    }
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  }),
  
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  }),
};

// Jobs API
export const jobsAPI = {
  createJob: (jobData, token) => {
    console.log('Creating job with data:', jobData);
    return apiRequest('/jobs', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });
  },
  
  getJobs: (token) => apiRequest('/jobs', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  }),
  
  getJob: (id, token) => apiRequest(`/jobs/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  }),
  
  updateJob: (id, jobData, token) => {
    console.log('Updating job with data:', jobData);
    return apiRequest(`/jobs/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });
  },
  
  deleteJob: (id, token) => {
    console.log('DELETE request for job ID:', id);
    console.log('Token provided:', token ? 'Yes' : 'No');
    return apiRequest(`/jobs/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

export default apiRequest;