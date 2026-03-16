export interface Mandataire {
  nom: string;
  fonction: string;
}

export interface Case {
  case_id: string;
  case_type: string;
  description: string;
  priority: 'haute' | 'normale' | 'basse';
  mandataire: Mandataire;
  status: 'en_attente' | 'en_cours' | 'termine';
  created_at: string;
  updated_at: string;
}

export interface Expert {
  nom: string;
  prenom: string;
  competences: string[];
  score: string;
  justification: string;
}

export interface CreateCaseRequest {
  case_type: string;
  description: string;
  priority: 'haute' | 'normale' | 'basse';
}