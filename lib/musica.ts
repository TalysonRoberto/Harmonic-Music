import { Key, Note, Interval } from "tonal";
import type { Acidente, AcordeCampo, Modo, Nota } from "./types";

export const NOTAS: Nota[] = ["C", "D", "E", "F", "G", "A", "B"];

export const NOMES_NOTAS: Record<Nota, string> = {
  C: "Dó",
  D: "Ré",
  E: "Mi",
  F: "Fá",
  G: "Sol",
  A: "Lá",
  B: "Si",
};

export const SIMBOLOS_ACIDENTE: Record<Acidente, string> = {
  natural: "♮",
  sustenido: "♯",
  bemol: "♭",
};

export function notaParaTonal(nota: Nota, acidente: Acidente): string {
  const suffix: Record<Acidente, string> = {
    natural: "",
    sustenido: "#",
    bemol: "b",
  };
  return `${nota}${suffix[acidente]}`;
}

export function tonalParaExibicao(cifra: string): string {
  return cifra
    .replace(/([A-G])b/g, "$1♭")
    .replace(/([A-G])#/g, "$1♯");
}

export function calcularCampoHarmonico(
  nota: Nota,
  acidente: Acidente,
  modo: Modo
): AcordeCampo[] {
  const tonal = notaParaTonal(nota, acidente);

  if (!notaValida(nota, acidente)) {
    return [];
  }

  if (modo === "maior") {
    const escala = Key.majorKey(tonal).scale;
    if (!escala || escala.length === 0) return [];
    return escala.map((notaEscala, index) => ({
      grau: ["I", "II", "III", "IV", "V", "VI", "VII"][index],
      cifra: tonalParaExibicao(montarTriadeMaior(escala, index)),
      qualidade: qualidadeTriadeMaior(index),
    }));
  }

  const escala = Key.minorKey(tonal).natural.scale;
  if (!escala || escala.length === 0) return [];
  return escala.map((notaEscala, index) => ({
    grau: ["i", "ii", "iii", "iv", "v", "vi", "vii"][index],
    cifra: tonalParaExibicao(montarTriadeMenor(escala, index)),
    qualidade: qualidadeTriadeMenor(index),
  }));
}

function montarTriadeMaior(escala: readonly string[], grau: number): string {
  const raiz = escala[grau];
  const terca = escala[(grau + 2) % 7];
  const quinta = escala[(grau + 4) % 7];
  return cifraTriade(raiz, terca, quinta, "maior", grau);
}

function montarTriadeMenor(escala: readonly string[], grau: number): string {
  const raiz = escala[grau];
  const terca = escala[(grau + 2) % 7];
  const quinta = escala[(grau + 4) % 7];
  return cifraTriade(raiz, terca, quinta, "menor", grau);
}

function cifraTriade(
  raiz: string,
  terca: string,
  quinta: string,
  modo: "maior" | "menor",
  grau: number
): string {
  const intervaloTerca = Interval.distance(raiz, terca);
  const intervaloQuinta = Interval.distance(raiz, quinta);

  const tercaMaior = intervaloTerca === "3M";
  const tercaMenor = intervaloTerca === "3m";
  const quintaJusta = intervaloQuinta === "5P";
  const quintaDiminuta = intervaloQuinta === "5d";

  let suffix = "";
  if (tercaMaior && quintaJusta) suffix = "";
  else if (tercaMenor && quintaJusta) suffix = "m";
  else if (tercaMenor && quintaDiminuta) suffix = "dim";
  else if (tercaMaior && quintaDiminuta) suffix = "dim";
  else suffix = "";

  return `${raiz}${suffix}`;
}

function qualidadeTriadeMaior(grau: number): string {
  if (grau === 6) return "Diminuto";
  if ([0, 3, 4].includes(grau)) return "Maior";
  return "Menor";
}

function qualidadeTriadeMenor(grau: number): string {
  if (grau === 1) return "Diminuto";
  if ([0, 3, 4].includes(grau)) return "Menor";
  return "Maior";
}

export function notaValida(nota: Nota, acidente: Acidente): boolean {
  if (acidente === "sustenido" && (nota === "E" || nota === "B")) return false;
  if (acidente === "bemol" && (nota === "C" || nota === "F")) return false;
  const nome = notaParaTonal(nota, acidente);
  const pc = Note.get(nome);
  return pc !== null && pc.empty !== true;
}

export function extrairVideoId(link: string): string | null {
  if (!link) return null;
  const regex = /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
  const match = link.match(regex);
  return match ? match[1] : null;
}
