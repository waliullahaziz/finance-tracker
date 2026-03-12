const API_BASE_URL = 'http://10.0.2.2:8080/api'; // Android emulator localhost
// const API_BASE_URL = 'http://localhost:8080/api'; // iOS simulator

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Something went wrong');
  }
  return response.json();
};

export const api = {
  // Transactions
  getTransactions: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`);
      return handleResponse(response);
    } catch (error) {
      console.log('API not available, using mock data:', error.message);
      return null;
    }
  },

  getTransaction: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`);
      return handleResponse(response);
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },

  createTransaction: async (transaction) => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction),
      });
      return handleResponse(response);
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },

  deleteTransaction: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete');
      return true;
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },

  // Dashboard Summary
  getDashboardSummary: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/summary`);
      return handleResponse(response);
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },

  // Categories
  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      return handleResponse(response);
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },

  // Monthly Stats
  getMonthlyStats: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats/monthly`);
      return handleResponse(response);
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },

  getCategoryStats: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats/categories`);
      return handleResponse(response);
    } catch (error) {
      console.log('API not available:', error.message);
      return null;
    }
  },
};
