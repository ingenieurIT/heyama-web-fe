import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/objects';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ObjectData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

export const objectsAPI = {
  createObject: async (title: string, description: string, imageFile: File): Promise<ObjectData> => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('image', imageFile);

    const response = await api.post('/objects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getAllObjects: async (): Promise<ObjectData[]> => {
    const response = await api.get('/objects');
    return response.data;
  },

  getObject: async (id: string): Promise<ObjectData> => {
    const response = await api.get(`/objects/${id}`);
    return response.data;
  },

  deleteObject: async (id: string): Promise<void> => {
    await api.delete(`/objects/${id}`);
  },
};
