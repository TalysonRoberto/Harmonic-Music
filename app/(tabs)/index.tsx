import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SeletorNota } from "../../components/harmonico/SeletorNota";
import { SeletorAcidente } from "../../components/harmonico/SeletorAcidente";
import { SeletorModo } from "../../components/harmonico/SeletorModo";
import { CampoHarmonico } from "../../components/harmonico/CampoHarmonico";
import { ModalSalvar } from "../../components/biblioteca/ModalSalvar";
import { WaveBackground } from "../../components/ui/WaveBackground";
import { calcularCampoHarmonico } from "../../lib/musica";
import { salvarProgressao } from "../../lib/storage";
import { COLORS } from "../../lib/theme";
import type { Nota, Acidente, Modo, CampoHarmonicoSalvo } from "../../lib/types";

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ nota?: string; acidente?: string; modo?: string }>();
  const { width } = useWindowDimensions();
  const isWeb = width > 768;

  const notaInicial = (params.nota as Nota) ?? "C";
  const acidenteInicial = (params.acidente as Acidente) ?? "natural";
  const modoInicial = (params.modo as Modo) ?? "maior";

  const [nota, setNota] = useState<Nota>(notaInicial);
  const [acidente, setAcidente] = useState<Acidente>(acidenteInicial);
  const [modo, setModo] = useState<Modo>(modoInicial);
  const [modalVisivel, setModalVisivel] = useState(false);

  const handleSalvar = useCallback(async (nomeMusica: string, link?: string) => {
    const acordes = calcularCampoHarmonico(nota, acidente, modo);
    const progressao: CampoHarmonicoSalvo = {
      id: `${Date.now()}`,
      nomeMusica,
      link,
      nota,
      acidente,
      modo,
      acordes,
      criadoEm: Date.now(),
    };
    await salvarProgressao(progressao);
    setModalVisivel(false);
  }, [nota, acidente, modo]);

  return (
    <SafeAreaView style={styles.container}>
      <WaveBackground />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, isWeb && styles.innerWeb]}>
          <Text style={styles.header}>Campo Harmônico</Text>

          <View style={styles.section}>
            <SeletorNota nota={nota} onChange={setNota} />
          </View>

          <View style={styles.section}>
            <SeletorAcidente acidente={acidente} onChange={setAcidente} />
          </View>

          <View style={styles.section}>
            <SeletorModo modo={modo} onChange={setModo} />
          </View>

          <CampoHarmonico nota={nota} acidente={acidente} modo={modo} />

          <TouchableOpacity
            onPress={() => setModalVisivel(true)}
            style={styles.saveButton}
            activeOpacity={0.8}
          >
            <Text style={styles.saveText}>Salvar campo harmônico</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ModalSalvar
        visivel={modalVisivel}
        onSalvar={handleSalvar}
        onCancelar={() => setModalVisivel(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark900,
  },
  scroll: {
    flex: 1,
    zIndex: 10,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  inner: {
    marginHorizontal: "auto",
    width: "100%",
  },
  innerWeb: {
    maxWidth: 672,
  },
  header: {
    textAlign: "center",
    color: COLORS.gold,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 4,
    marginTop: 24,
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  saveButton: {
    marginHorizontal: 24,
    marginTop: 32,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: COLORS.gold,
    alignItems: "center",
  },
  saveText: {
    color: COLORS.dark900,
    fontWeight: "700",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
