import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Case } from '../types';
import { api } from '../api';

const Dashboard: React.FC = () => {
  const [cases, setCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const data = await api.getCases();
        setCases(data);
      } catch (error) {
        console.error('Erreur lors de la récupération des mandats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      <h1>Tableau de Bord Mandataire</h1>
      <Link to="/create">Créer un nouveau mandat</Link>
      <ul>
        {cases.map((caseItem) => (
          <li key={caseItem.case_id}>
            <Link to={`/case/${caseItem.case_id}`}>
              {caseItem.case_type} - {caseItem.status} - {caseItem.created_at}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;