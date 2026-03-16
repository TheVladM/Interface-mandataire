import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CreateCaseRequest } from '../types';
import { api } from '../api';

/**
 * Composant CreateMandate - Formulaire de création d'un nouveau mandat
 * Permet à l'utilisateur de saisir les informations du mandat et de le créer
 */
const CreateMandate: React.FC = () => {
  // État du formulaire avec valeurs par défaut
  const [formData, setFormData] = useState<CreateCaseRequest>({
    case_type: '',
    description: '',
    priority: 'normale',
  });
  // État pour gérer le chargement pendant la soumission
  const [loading, setLoading] = useState(false);
  // Hook pour la navigation programmatique
  const navigate = useNavigate();

  /**
   * Gestionnaire de changement pour les champs du formulaire
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /**
   * Gestionnaire de soumission du formulaire
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Appel API pour créer le mandat
      const newCase = await api.createCase(formData);
      // Redirection vers les détails du mandat créé
      navigate(`/case/${newCase.case_id}`);
    } catch (error) {
      console.error('Erreur lors de la création du mandat:', error);
      alert('Erreur lors de la création du mandat');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Carte contenant le formulaire */}
      <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-green-600 text-center">Créer un Mandat d'Investigation</h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Sélection du type de cas */}
          <div>
            <label htmlFor="case_type" className="block text-sm font-medium text-green-700">
              Type de cas
            </label>
            <select
              id="case_type"
              name="case_type"
              value={formData.case_type}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
            >
              <option value="">Sélectionner</option>
              <option value="fraude_bancaire">Fraude bancaire</option>
              <option value="intrusion_reseau">Intrusion réseau</option>
              <option value="malware">Malware</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          {/* Champ de description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-green-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder="Décrivez le cas en détail..."
            />
          </div>

          {/* Sélection de la priorité */}
          <div>
            <label htmlFor="priority" className="block text-sm font-medium text-green-700">
              Priorité
            </label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
            >
              <option value="basse">Basse</option>
              <option value="normale">Normale</option>
              <option value="haute">Haute</option>
            </select>
          </div>

          {/* Bouton de soumission */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
            >
              {loading ? 'Création...' : 'Créer le mandat'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMandate;