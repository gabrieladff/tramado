export type ScreenId = 
  | 'home'
  | 'artistas'
  | 'obras'
  | 'movimentos'
  | 'obra-individual'
  | 'contribuir'
  | 'movimento-especifico'
  | 'curadoria'
  | 'perfil-artista';

export interface ScreenInfo {
  id: ScreenId;
  title: string;
  isUnlocked: boolean;
  rawDescription?: string;
}
