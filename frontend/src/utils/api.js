import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Property API functions
export const propertyAPI = {
  // Get all properties with filters
  getProperties: async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/properties`, { params });
    return response.data;
  },

  // Get single property by ID
  getPropertyById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/properties/${id}`);
    return response.data;
  },

  // Create new property
  createProperty: async (propertyData, images) => {
    const formData = new FormData();

    // Append property data
    Object.keys(propertyData).forEach(key => {
      if (propertyData[key] !== null && propertyData[key] !== undefined) {
        if (key === 'amenities' && Array.isArray(propertyData[key])) {
          formData.append(key, JSON.stringify(propertyData[key]));
        } else if (key === 'address' && typeof propertyData[key] === 'object') {
          formData.append(key, JSON.stringify(propertyData[key]));
        } else {
          formData.append(key, propertyData[key]);
        }
      }
    });

    // Append images
    if (images && images.length > 0) {
      images.forEach(image => {
        formData.append('images', image);
      });
    }

    const response = await axios.post(`${API_BASE_URL}/properties`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Update property
  updateProperty: async (id, propertyData, images) => {
    const formData = new FormData();

    // Append property data
    Object.keys(propertyData).forEach(key => {
      if (propertyData[key] !== null && propertyData[key] !== undefined) {
        if (key === 'amenities' && Array.isArray(propertyData[key])) {
          formData.append(key, JSON.stringify(propertyData[key]));
        } else if (key === 'address' && typeof propertyData[key] === 'object') {
          formData.append(key, JSON.stringify(propertyData[key]));
        } else {
          formData.append(key, propertyData[key]);
        }
      }
    });

    // Append images
    if (images && images.length > 0) {
      images.forEach(image => {
        formData.append('images', image);
      });
    }

    const response = await axios.put(`${API_BASE_URL}/properties/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Delete property
  deleteProperty: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/properties/${id}`);
    return response.data;
  },

  // Get user's property listings
  getMyListings: async () => {
    const response = await axios.get(`${API_BASE_URL}/properties/my/listings`);
    return response.data;
  }
};

// Auth API functions are handled in AuthContext

export const engineerAPI = {
  // Get all engineers
  getEngineers: async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/engineers`, { params });
    return response.data;
  },

  // Get engineer by ID
  getEngineerById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/engineers/${id}`);
    return response.data;
  },

  // Add review to engineer
  addEngineerReview: async (id, reviewData) => {
    const response = await axios.post(`${API_BASE_URL}/engineers/${id}/review`, reviewData);
    return response.data;
  }
};

export const shopAPI = {
  // Get all shops
  getShops: async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/shops`, { params });
    return response.data;
  },

  // Search shops by materials
  searchShops: async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/shops/search`, { params });
    return response.data;
  },

  // Get shop by ID
  getShopById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/shops/${id}`);
    return response.data;
  },

  // Add review to shop
  addShopReview: async (id, reviewData) => {
    const response = await axios.post(`${API_BASE_URL}/shops/${id}/review`, reviewData);
    return response.data;
  }
};

export const estimateAPI = {
  // Get user estimates
  getUserEstimates: async () => {
    const response = await axios.get(`${API_BASE_URL}/estimates`);
    return response.data;
  },

  // Create estimate
  createEstimate: async (estimateData) => {
    const response = await axios.post(`${API_BASE_URL}/estimates`, estimateData);
    return response.data;
  },

  // Update estimate
  updateEstimate: async (id, updateData) => {
    const response = await axios.put(`${API_BASE_URL}/estimates/${id}`, updateData);
    return response.data;
  },

  // Generate quick estimate
  generateEstimate: async (params) => {
    const response = await axios.post(`${API_BASE_URL}/estimates/quick-estimate`, params);
    return response.data;
  }
};

export default {
  propertyAPI,
  engineerAPI,
  shopAPI,
  estimateAPI
};
