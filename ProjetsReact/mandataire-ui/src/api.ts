import axios from 'axios';
import type { Case, Expert, CreateCaseRequest } from './types';

const API_BASE_URL = 'http://localhost:8000/api/v1'; // Ajuster selon l'API backend

export const api = {
  createCase: async (data: CreateCaseRequest): Promise<Case> => {
    const response = await axios.post(`${API_BASE_URL}/cases`, data);
    return response.data;
  },

  getCases: async (): Promise<Case[]> => {
    const response = await axios.get(`${API_BASE_URL}/cases`);
    return response.data;
  },

  getCase: async (caseId: string): Promise<Case> => {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}`);
    return response.data;
  },

  getExperts: async (caseId: string): Promise<Expert[]> => {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}/experts`);
    return response.data;
  },

  downloadMandatePDF: async (caseId: string): Promise<void> => {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}/mandate.pdf`, {
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `mandat_${caseId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};