export type Nota = "C" | "D" | "E" | "F" | "G" | "A" | "B";
export type Acidente = "natural" | "sustenido" | "bemol";
export type Modo = "maior" | "menor";

export interface AcordeCampo {
  grau: string;
  cifra: string;
  qualidade: string;
}

export interface Musica {
  id: string;
  nome: string;
  tonalidade: string;
  link?: string;
  nota: Nota;
  acidente: Acidente;
  modo: Modo;
  dataCriacao: number;
}

export interface Perfil {
  nome: string;
  foto?: string;
}
