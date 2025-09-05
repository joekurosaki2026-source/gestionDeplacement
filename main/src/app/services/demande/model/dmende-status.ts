export enum DemandeStatus {
  // En validation
  A_VALIDER_CD = 'À valider par Chef de Département',
  A_VALIDER_DP = 'À valider par Directeur de Pôle',
  A_VALIDER_DG = 'À valider par Direction Générale',
  A_VALIDER_DAF = 'À valider par Direction Administrative et Financière',
  A_VALIDER_RH = 'À valider par Ressources Humaines',
  A_VALIDER_AUTRE = 'À valider par un autre responsable',

  // Rejetée par
  REJETEE_CD = 'Rejetée par Chef de Département',
  REJETEE_DP = 'Rejetée par Directeur de Pôle',
  REJETEE_DG = 'Rejetée par Direction Générale',
  REJETEE_DAF = 'Rejetée par Direction Administrative et Financière',
  REJETEE_RH = 'Rejetée par Ressources Humaines',
  REJETEE_AUTRE = 'Rejetée par un autre responsable',

  // Statuts annexes
  A_RECTIFIER = 'À rectifier',
  VALIDEE = 'Demande validée',
  ANNULEE = 'Demande annulée',
}
