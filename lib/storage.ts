import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Musica, Perfil } from "./types";

const PREFIX = "@harmonic:";
const KEYS = {
  musicas: `${PREFIX}musicas`,
  perfil: `${PREFIX}perfil`,
};

export async function listarMusicas(): Promise<Musica[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.musicas);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function salvarMusica(musica: Musica): Promise<void> {
  const musicas = await listarMusicas();
  musicas.unshift(musica);
  await AsyncStorage.setItem(KEYS.musicas, JSON.stringify(musicas));
}

export async function excluirMusica(id: string): Promise<void> {
  const musicas = await listarMusicas();
  const filtradas = musicas.filter((m) => m.id !== id);
  await AsyncStorage.setItem(KEYS.musicas, JSON.stringify(filtradas));
}

export async function obterPerfil(): Promise<Perfil | null> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.perfil);
    if (!raw) return null;
    return JSON.parse(raw) as Perfil;
  } catch {
    return null;
  }
}

export async function salvarPerfil(perfil: Perfil): Promise<void> {
  await AsyncStorage.setItem(KEYS.perfil, JSON.stringify(perfil));
}
