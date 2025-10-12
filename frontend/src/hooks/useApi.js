import { useCallback, useState } from 'react';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const callApi = useCallback(async (apiCall, options = {}) => {
    const {
      onSuccess,
      onError,
      showError = true
    } = options;

    setLoading(true);
    setError(null);

    try {
      const response = await apiCall();
      if (onSuccess) {
        onSuccess(response.data);
      }
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.detail || err.message || 'Something went wrong';
      setError(errorMessage);
      
      if (onError) {
        onError(errorMessage);
      } else if (showError) {
        console.error('API Error:', errorMessage);
      }
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    loading,
    error,
    callApi,
    clearError
  };
};