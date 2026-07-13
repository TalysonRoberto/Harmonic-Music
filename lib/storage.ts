import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CampoHarmonicoSalvo, PerfilUsuario } from "./types";

const STORAGE_VERSION = 1;
const PREFIX = "@harmonic:";
const KEYS = {
  version: `${PREFIX}version`,
  progressoes: `${PREFIX}progressoes`,
  perfil: `${PREFIX}perfil`,
};

export async function inicializarStorage(): Promise<void> {
  const versaoAtual = await AsyncStorage.getItem(KEYS.version);
  if (versaoAtual === null) {
    await AsyncStorage.setItem(KEYS.version, String(STORAGE_VERSION));
    return;
  }
  if (Number(versaoAtual) < STORAGE_VERSION) {
    await migrarStorage(Number(versaoAtual), STORAGE_VERSION);
  }
}

async function migrarStorage(de: number, para: number): Promise<void> {
  // Futuro: adicionar migrações conforme o schema evolui.
  await AsyncStorage.setItem(KEYS.version, String(para));
}

export async function carregarProgressoes(): Promise<CampoHarmonicoSalvo[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.progressoes);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function salvarProgressao(
  progressao: CampoHarmonicoSalvo
): Promise<void> {
  const progressoes = await carregarProgressoes();
  progressoes.unshift(progressao);
  await AsyncStorage.setItem(KEYS.progressoes, JSON.stringify(progressoes));
}

export async function excluirProgressao(id: string): Promise<void> {
  const progressoes = await carregarProgressoes();
  const filtradas = progressoes.filter((p) => p.id !== id);
  await AsyncStorage.setItem(KEYS.progressoes, JSON.stringify(filtradas));
}

export async function carregarPerfil(): Promise<PerfilUsuario | null> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.perfil);
    if (!raw) return null;
    return JSON.parse(raw) as PerfilUsuario;
  } catch {
    return null;
  }
}

export async function salvarPerfil(perfil: PerfilUsuario): Promise<void> {
  await AsyncStorage.setItem(KEYS.perfil, JSON.stringify(perfil));
}
