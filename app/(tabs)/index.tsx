import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { Header } from "../../components/ui/Header";
import { CampoHarmonico } from "../../components/harmonico/CampoHarmonico";
import { SeletorNota } from "../../components/harmonico/SeletorNota";
import { SeletorAcidente } from "../../components/harmonico/SeletorAcidente";
import { SeletorModo } from "../../components/harmonico/SeletorModo";
import { ModalSalvar } from "../../components/biblioteca/ModalSalvar";
import { calcularCampoHarmonico, NOMES_NOTAS, SIMBOLOS_ACIDENTE } from "../../lib/musica";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import type { Nota, Acidente, Modo } from "../../lib/types";

export default function HomeScreen() {
  const [nota, setNota] = useState<Nota>("C");
  const [acidente, setAcidente] = useState<Acidente>("natural");
  const [modo, setModo] = useState<Modo>("maior");
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshHeader, setRefreshHeader] = useState(0);

  const campo = calcularCampoHarmonico(nota, acidente, modo);

  const tonalidade = `${NOMES_NOTAS[nota]}${SIMBOLOS_ACIDENTE[acidente]} ${modo === "maior" ? "Maior" : "Menor"}`;

  useFocusEffect(
    useCallback(() => {
      setRefreshHeader((prev) => prev + 1);
    }, [])
  );

  return (
    <View style={styles.container}>
      <Header title="Home" key={refreshHeader} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.saveText}>Salvar Campo Harmônico</Text>
          <View style={styles.saveIcon}>
            <View style={styles.saveIconLine} />
            <View style={styles.saveIconLineShort} />
          </View>
        </TouchableOpacity>

        <View style={styles.harmonicContainer}>
          <CampoHarmonico acordes={campo} />
        </View>
      </ScrollView>

      <View style={styles.selectorContainer}>
        <View style={styles.selectorRow}>
          <SeletorModo modo={modo} onChange={setModo} />
          <SeletorAcidente acidente={acidente} onChange={setAcidente} />
        </View>
        <View style={styles.noteSelectorRow}>
          <SeletorNota nota={nota} onChange={setNota} />
        </View>
      </View>

      <ModalSalvar
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        nota={nota}
        acidente={acidente}
        modo={modo}
        tonalidade={tonalidade}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: SPACING.lg,
  },
  saveText: {
    fontSize: 13,
    color: COLORS.gray300,
    marginRight: SPACING.sm,
  },
  saveIcon: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    borderRadius: BORDER_RADIUS.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  saveIconLine: {
    width: 12,
    height: 2,
    backgroundColor: COLORS.gray300,
    borderRadius: 1,
  },
  saveIconLineShort: {
    width: 2,
    height: 12,
    backgroundColor: COLORS.gray300,
    borderRadius: 1,
    position: "absolute",
  },
  harmonicContainer: {
    marginTop: SPACING.sm,
  },
  selectorContainer: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.05)",
  },
  selectorRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },
  noteSelectorRow: {
    justifyContent: "center",
  },
});
