/**
 * Simule un délai réseau.
 * Permet de visualiser le rendu en streaming : chaque bloc attend sa propre
 * durée avant de résoudre, indépendamment des autres.
 */
export function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
