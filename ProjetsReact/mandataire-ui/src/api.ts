import axios from 'axios';
import type { Case, Expert, CreateCaseRequest } from './types';

/**
 * Services API pour l'Interface Mandataire
 * Gère toutes les communications avec l'API backend FastAPI
 */

// URL de base de l'API backend a modifier par l'equipe qui s'occupe du back end
const API_BASE_URL = 'http://localhost:8000/api/v1';

/**
 * Objet contenant toutes les fonctions API
 */
export const api = {
  /**
   * Crée un nouveau mandat d'investigation
   * @param data - Données du mandat à créer
   * @returns Le mandat créé avec son ID
   */
  createCase: async (data: CreateCaseRequest): Promise<Case> => {
    const response = await axios.post(`${API_BASE_URL}/cases`, data);
    return response.data;
  },

  /**
   * Récupère la liste de tous les mandats
   * @returns Liste des mandats
   */
  getCases: async (): Promise<Case[]> => {
    const response = await axios.get(`${API_BASE_URL}/cases`);
    return response.data;
  },

  /**
   * Récupère les détails d'un mandat spécifique
   * @param caseId - ID du mandat
   * @returns Détails du mandat
   */
  getCase: async (caseId: string): Promise<Case> => {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}`);
    return response.data;
  },

  /**
   * Récupère les experts proposés pour un mandat
   * @param caseId - ID du mandat
   * @returns Liste des 3 experts proposés
   */
  getExperts: async (caseId: string): Promise<Expert[]> => {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}/experts`);
    return response.data;
  },

  /**
   * Télécharge le PDF du mandat
   * @param caseId - ID du mandat
   * Déclenche automatiquement le téléchargement du fichier
   */
  downloadMandatePDF: async (caseId: string): Promise<void> => {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}/mandate.pdf`, {
      responseType: 'blob', // Important pour les fichiers binaires
    });
    // Création d'un lien temporaire pour le téléchargement
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `mandat_${caseId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};