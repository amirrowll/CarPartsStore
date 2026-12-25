import axios from 'axios'
import authService from './authService'

const API_URL = '/api'

const productService = {
  getProducts: async (params?: any) => {
    const response = await axios.get(`${API_URL}/products`, {
      params,
      headers: authService.getAuthHeader(),
    })
    return response.data
  },

  getProduct: async (id: number) => {
    const response = await axios.get(`${API_URL}/products/${id}`, {
      headers: authService.getAuthHeader(),
    })
    return response.data
  },

  createProduct: async (productData: any) => {
    const response = await axios.post(`${API_URL}/products`, productData, {
      headers: authService.getAuthHeader(),
    })
    return response.data
  },

  updateProduct: async (id: number, productData: any) => {
    const response = await axios.put(`${API_URL}/products/${id}`, productData, {
      headers: authService.getAuthHeader(),
    })
    return response.data
  },

  deleteProduct: async (id: number) => {
    const response = await axios.delete(`${API_URL}/products/${id}`, {
      headers: authService.getAuthHeader(),
    })
    return response.data
  },

  uploadImage: async (imageFile: File) => {
    const formData = new FormData()
    formData.append('image', imageFile)
    
    const response = await axios.post(`${API_URL}/products/upload`, formData, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },
}

export default productService