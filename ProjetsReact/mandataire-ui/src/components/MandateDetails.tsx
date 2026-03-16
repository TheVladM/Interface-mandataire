import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Case, Expert } from '../types';
import { api } from '../api';

/**
 * Composant MandateDetails - Page de détails d'un mandat spécifique
 * Affiche les informations du mandat, les experts proposés et permet le téléchargement PDF
 */
const MandateDetails: React.FC = () => {
  // Récupération de l'ID du mandat depuis l'URL
  const { caseId } = useParams<{ caseId: string }>();
  // États pour stocker les données
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [experts, setExperts] = useState<Expert[]>([]);
  const [loading, setLoading] = useState(true);

  // Effet pour charger les données du mandat et des experts
  useEffect(() => {
    if (!caseId) return;
    const fetchData = async () => {
      try {
        // Récupération des détails du mandat
        const caseInfo = await api.getCase(caseId);
        setCaseData(caseInfo);
        // Récupération des experts proposés
        const expertsData = await api.getExperts(caseId);
        setExperts(expertsData);
      } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [caseId]);

  /**
   * Gestionnaire pour le téléchargement du PDF du mandat
   */
  const handleDownloadPDF = async () => {
    if (!caseId) return;
    try {
      await api.downloadMandatePDF(caseId);
    } catch (error) {
      console.error('Erreur lors du téléchargement du PDF:', error);
    }
  };

  // Affichage du chargement
  if (loading) return <div className="text-center py-10">Chargement...</div>;
  // Affichage d'erreur si mandat non trouvé
  if (!caseData) return <div className="text-center py-10">Mandat non trouvé</div>;

  return (
    <div className="space-y-6">
      {/* Section des détails du mandat */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-green-600">Détails du Mandat</h3>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200">
            {/* ID du mandat */}
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-green-500">ID du mandat</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{caseData.case_id}</dd>
            </div>
            {/* Type de cas */}
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-green-500">Type de cas</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{caseData.case_type.replace('_', ' ')}</dd>
            </div>
            {/* Description */}
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-green-500">Description</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{caseData.description}</dd>
            </div>
            {/* Priorité */}
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-green-500">Priorité</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{caseData.priority}</dd>
            </div>
            {/* Statut avec badge coloré */}
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-green-500">Statut</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  caseData.status === 'en_cours' ? 'bg-green-100 text-green-800' :
                  caseData.status === 'termine' ? 'bg-gray-100 text-gray-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {caseData.status.replace('_', ' ')}
                </span>
              </dd>
            </div>
            {/* Informations du mandataire */}
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-green-500">Mandataire</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {caseData.mandataire.nom} - {caseData.mandataire.fonction}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Bouton de téléchargement PDF */}
      <div className="flex justify-center">
        <button
          onClick={handleDownloadPDF}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          Télécharger le PDF du Mandat
        </button>
      </div>

      {/* Section des experts proposés */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-green-600">Experts Proposés</h3>
        </div>
        <div className="border-t border-gray-200">
          <ul className="divide-y divide-gray-200">
            {experts.map((expert, index) => (
              <li key={index} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {/* Avatar générique de l'expert */}
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-700">
                          {expert.prenom[0]}{expert.nom[0]}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      {/* Nom et score de l'expert */}
                      <div className="text-sm font-medium text-gray-900">
                        {expert.prenom} {expert.nom}
                      </div>
                      <div className="text-sm text-gray-500">
                        Score: {expert.score}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    {/* Compétences et justification */}
                    <div className="text-sm text-gray-900">
                      {expert.competences.join(', ')}
                    </div>
                    <div className="text-sm text-gray-500">
                      {expert.justification}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MandateDetails;