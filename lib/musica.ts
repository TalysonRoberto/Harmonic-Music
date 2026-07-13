import { Key, Note } from "tonal";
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

export function tonalParaExibicao(nota: string): string {
  return nota
    .replace(/C#/g, "C♯")
    .replace(/Db/g, "D♭")
    .replace(/D#/g, "D♯")
    .replace(/Eb/g, "E♭")
    .replace(/F#/g, "F♯")
    .replace(/Gb/g, "G♭")
    .replace(/G#/g, "G♯")
    .replace(/Ab/g, "A♭")
    .replace(/A#/g, "A♯")
    .replace(/Bb/g, "B♭")
    .replace(/E#/g, "E♯")
    .replace(/Fb/g, "F♭")
    .replace(/B#/g, "B♯")
    .replace(/Cb/g, "C♭");
}

export function calcularCampoHarmonico(
  nota: Nota,
  acidente: Acidente,
  modo: Modo
): AcordeCampo[] {
  const tonal = notaParaTonal(nota, acidente);

  if (modo === "maior") {
    const key = Key.majorKey(tonal);
    if (!key || !key.chords || key.chords.length === 0) {
      return [];
    }
    return key.chords.map((cifra, index) => ({
      grau: ["I", "II", "III", "IV", "V", "VI", "VII"][index],
      cifra: tonalParaExibicao(cifra),
      qualidade: qualidadeDoAcorde(cifra),
    }));
  }

  const key = Key.minorKey(tonal);
  if (!key || !key.natural || !key.natural.chords || key.natural.chords.length === 0) {
    return [];
  }
  return key.natural.chords.map((cifra, index) => ({
    grau: ["i", "ii", "iii", "iv", "v", "vi", "vii"][index],
    cifra: tonalParaExibicao(cifra),
    qualidade: qualidadeDoAcorde(cifra),
  }));
}

function qualidadeDoAcorde(cifra: string): string {
  if (cifra.includes("dim") || cifra.includes("°")) return "Diminuto";
  if (/m(?!aj)/.test(cifra)) return "Menor";
  return "Maior";
}

export function notaValida(nota: Nota, acidente: Acidente): boolean {
  const nome = notaParaTonal(nota, acidente);
  const pc = Note.get(nome);
  return pc !== null && pc.empty !== true;
}
