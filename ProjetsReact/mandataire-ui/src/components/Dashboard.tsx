import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Case } from '../types';
import { api } from '../api';

/**
 * Composant Dashboard - Page d'accueil de l'Interface Mandataire
 * Affiche la liste des mandats avec leurs statuts et permet la navigation
 */
const Dashboard: React.FC = () => {
  // État pour stocker la liste des mandats
  const [cases, setCases] = useState<Case[]>([]);
  // État pour gérer l'affichage du chargement
  const [loading, setLoading] = useState(true);

  // Effet pour charger les mandats au montage du composant
  useEffect(() => {
    const fetchCases = async () => {
      try {
        // Appel API pour récupérer tous les mandats
        const data = await api.getCases();
        setCases(data);
      } catch (error) {
        console.error('Erreur lors de la récupération des mandats:', error);
      } finally {
        // Fin du chargement
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  // Affichage du message de chargement
  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div className="px-4 py-6 sm:px-0">
      {/* En-tête avec titre et bouton de création */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-green-600">Tableau de Bord</h2>
        <Link
          to="/create"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          Créer un mandat
        </Link>
      </div>

      {/* Liste des mandats dans une carte */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {cases.map((caseItem) => (
            <li key={caseItem.case_id}>
              {/* Lien vers les détails du mandat */}
              <Link to={`/case/${caseItem.case_id}`} className="block hover:bg-green-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {/* Type de cas avec style spécial */}
                      <p className="text-sm font-medium text-green-600 truncate">
                        {caseItem.case_type.replace('_', ' ').toUpperCase()}
                      </p>
                      {/* Badge de statut coloré */}
                      <p className="ml-2 flex-shrink-0 flex">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          caseItem.status === 'en_cours' ? 'bg-green-100 text-green-800' :
                          caseItem.status === 'termine' ? 'bg-gray-100 text-gray-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {caseItem.status.replace('_', ' ')}
                        </span>
                      </p>
                    </div>
                    {/* Date de création */}
                    <div className="ml-2 flex-shrink-0">
                      <p className="text-sm text-gray-500">
                        {new Date(caseItem.created_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  {/* Description tronquée */}
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        {caseItem.description.substring(0, 100)}...
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;