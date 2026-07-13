export type Nota = "C" | "D" | "E" | "F" | "G" | "A" | "B";
export type Acidente = "natural" | "sustenido" | "bemol";
export type Modo = "maior" | "menor";

export interface AcordeCampo {
  grau: string;
  cifra: string;
  qualidade: string;
}

export interface CampoHarmonicoSalvo {
  id: string;
  nomeMusica: string;
  link?: string;
  nota: Nota;
  acidente: Acidente;
  modo: Modo;
  acordes: AcordeCampo[];
  criadoEm: number;
}

export interface PerfilUsuario {
  nome: string;
  fotoUri?: string;
}
