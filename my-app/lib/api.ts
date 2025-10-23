import apiClient from "./axios";

// Generic API response type
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}

// Generic API error type
export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

// HTTP Methods
export const api = {
  // GET request
  get: async <T = any>(
    url: string,
    params?: Record<string, any>
  ): Promise<ApiResponse<T>> => {
    try {
      const response = await apiClient.get(url, { params });
      return {
        data: response.data,
        success: true,
        message: "Request successful",
      };
    } catch (error: any) {
      throw {
        message:
          error.response?.data?.message || error.message || "Request failed",
        status: error.response?.status,
        data: error.response?.data,
      } as ApiError;
    }
  },

  // POST request
  post: async <T = any>(url: string, data?: any): Promise<ApiResponse<T>> => {
    try {
      const response = await apiClient.post(url, data);
      return {
        data: response.data,
        success: true,
        message: "Request successful",
      };
    } catch (error: any) {
      throw {
        message:
          error.response?.data?.message || error.message || "Request failed",
        status: error.response?.status,
        data: error.response?.data,
      } as ApiError;
    }
  },

  // PUT request
  put: async <T = any>(url: string, data?: any): Promise<ApiResponse<T>> => {
    try {
      const response = await apiClient.put(url, data);
      return {
        data: response.data,
        success: true,
        message: "Request successful",
      };
    } catch (error: any) {
      throw {
        message:
          error.response?.data?.message || error.message || "Request failed",
        status: error.response?.status,
        data: error.response?.data,
      } as ApiError;
    }
  },

  // PATCH request
  patch: async <T = any>(url: string, data?: any): Promise<ApiResponse<T>> => {
    try {
      const response = await apiClient.patch(url, data);
      return {
        data: response.data,
        success: true,
        message: "Request successful",
      };
    } catch (error: any) {
      throw {
        message:
          error.response?.data?.message || error.message || "Request failed",
        status: error.response?.status,
        data: error.response?.data,
      } as ApiError;
    }
  },

  // DELETE request
  delete: async <T = any>(url: string): Promise<ApiResponse<T>> => {
    try {
      const response = await apiClient.delete(url);
      return {
        data: response.data,
        success: true,
        message: "Request successful",
      };
    } catch (error: any) {
      throw {
        message:
          error.response?.data?.message || error.message || "Request failed",
        status: error.response?.status,
        data: error.response?.data,
      } as ApiError;
    }
  },
};

export default api;
