import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Case, Expert } from '../types';
import { api } from '../api';

const MandateDetails: React.FC = () => {
  const { caseId } = useParams<{ caseId: string }>();
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [experts, setExperts] = useState<Expert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!caseId) return;
    const fetchData = async () => {
      try {
        const caseInfo = await api.getCase(caseId);
        setCaseData(caseInfo);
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

  const handleDownloadPDF = async () => {
    if (!caseId) return;
    try {
      await api.downloadMandatePDF(caseId);
    } catch (error) {
      console.error('Erreur lors du téléchargement du PDF:', error);
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (!caseData) return <div>Mandat non trouvé</div>;

  return (
    <div>
      <h1>Détails du Mandat</h1>
      <p><strong>ID:</strong> {caseData.case_id}</p>
      <p><strong>Type:</strong> {caseData.case_type}</p>
      <p><strong>Description:</strong> {caseData.description}</p>
      <p><strong>Priorité:</strong> {caseData.priority}</p>
      <p><strong>Statut:</strong> {caseData.status}</p>
      <p><strong>Mandataire:</strong> {caseData.mandataire.nom} - {caseData.mandataire.fonction}</p>
      <button onClick={handleDownloadPDF}>Télécharger le PDF du Mandat</button>

      <h2>Experts Proposés</h2>
      <ul>
        {experts.map((expert, index) => (
          <li key={index}>
            <p><strong>Nom:</strong> {expert.prenom} {expert.nom}</p>
            <p><strong>Compétences:</strong> {expert.competences.join(', ')}</p>
            <p><strong>Score:</strong> {expert.score}</p>
            <p><strong>Justification:</strong> {expert.justification}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MandateDetails;