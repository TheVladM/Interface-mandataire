import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CreateCaseRequest } from '../types';
import { api } from '../api';

const CreateMandate: React.FC = () => {
  const [formData, setFormData] = useState<CreateCaseRequest>({
    case_type: '',
    description: '',
    priority: 'normale',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newCase = await api.createCase(formData);
      navigate(`/case/${newCase.case_id}`);
    } catch (error) {
      console.error('Erreur lors de la création du mandat:', error);
      alert('Erreur lors de la création du mandat');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Créer un Mandat d'Investigation</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Type de cas:</label>
          <select name="case_type" value={formData.case_type} onChange={handleChange} required>
            <option value="">Sélectionner</option>
            <option value="fraude_bancaire">Fraude bancaire</option>
            <option value="intrusion_reseau">Intrusion réseau</option>
            <option value="malware">Malware</option>
            <option value="autre">Autre</option>
          </select>
        </div>
        <div>
          <label>Description:</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required />
        </div>
        <div>
          <label>Priorité:</label>
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="basse">Basse</option>
            <option value="normale">Normale</option>
            <option value="haute">Haute</option>
          </select>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Création...' : 'Créer le mandat'}
        </button>
      </form>
    </div>
  );
};

export default CreateMandate;