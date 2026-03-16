/**
 * Interfaces TypeScript pour l'Interface Mandataire
 * Définit les types de données utilisés dans l'application
 */

// Interface représentant un mandataire (juge, chef d'entreprise, etc.)
export interface Mandataire {
  nom: string;      // Nom du mandataire
  fonction: string; // Fonction (ex: juge_instruction, chef_entreprise)
}

// Interface représentant un mandat d'investigation
export interface Case {
  case_id: string;                    // Identifiant unique du mandat
  case_type: string;                  // Type de cas (fraude_bancaire, intrusion_reseau, etc.)
  description: string;                // Description détaillée du cas
  priority: 'Avancée' | 'Standard' | 'Minimal'; // Niveau de priorité
  mandataire: Mandataire;             // Informations du mandataire
  status: 'en_attente' | 'en_cours' | 'termine'; // Statut actuel du mandat
  created_at: string;                 // Date de création (ISO string)
  updated_at: string;                 // Date de dernière mise à jour (ISO string)
}

// Interface représentant un expert proposé pour un mandat
export interface Expert {
  nom: string;        // Nom de l'expert
  prenom: string;     // Prénom de l'expert
  competences: string[]; // Liste des compétences
  score: string;      // Score textuel (ex: "Excellent", "Bon")
  justification: string; // Explication du choix de cet expert
}

// Interface pour la requête de création d'un mandat
export interface CreateCaseRequest {
  case_type: string;                  // Type de cas
  description: string;                // Description
  priority: 'Avancée' | 'Standard' | 'Minimal'; // Priorité
}