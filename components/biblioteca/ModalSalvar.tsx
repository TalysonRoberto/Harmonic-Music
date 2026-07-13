import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import { salvarMusica } from "../../lib/storage";
import type { Nota, Acidente, Modo } from "../../lib/types";

interface ModalSalvarProps {
  visible: boolean;
  onClose: () => void;
  nota: Nota;
  acidente: Acidente;
  modo: Modo;
  tonalidade: string;
}

export function ModalSalvar({
  visible,
  onClose,
  nota,
  acidente,
  modo,
  tonalidade,
}: ModalSalvarProps) {
  const [nome, setNome] = useState("");
  const [link, setLink] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function handleSalvar() {
    if (!nome.trim()) return;
    setSalvando(true);
    await salvarMusica({
      id: Date.now().toString(),
      nome: nome.trim(),
      tonalidade,
      link: link.trim(),
      nota,
      acidente,
      modo,
      dataCriacao: Date.now(),
    });
    setSalvando(false);
    setNome("");
    setLink("");
    onClose();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Salvar Progressão</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.field}>
              <Text style={styles.label}>Nome da música</Text>
              <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setNome}
                placeholder="Ex: Maravilhosa Graça"
                placeholderTextColor={COLORS.gray500}
                autoFocus
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Link do YouTube (opcional)</Text>
              <TextInput
                style={styles.input}
                value={link}
                onChangeText={setLink}
                placeholder="https://youtube.com/..."
                placeholderTextColor={COLORS.gray500}
                autoCapitalize="none"
                keyboardType="url"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Tonalidade</Text>
              <View style={styles.tonalidadeBox}>
                <Text style={styles.tonalidadeText}>{tonalidade}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.saveButton, (!nome.trim() || salvando) && styles.saveButtonDisabled]}
              onPress={handleSalvar}
              disabled={!nome.trim() || salvando}
            >
              <Text style={styles.saveButtonText}>
                {salvando ? "Salvando..." : "Salvar"}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: COLORS.overlay,
  },
  container: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
    minHeight: "50%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 18,
    fontWeight: FONTS.bold,
    color: COLORS.white,
  },
  closeButton: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: {
    fontSize: 28,
    color: COLORS.gray400,
    lineHeight: 32,
  },
  field: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 13,
    color: COLORS.gray300,
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    color: COLORS.white,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  tonalidadeBox: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  tonalidadeText: {
    color: COLORS.cyan,
    fontSize: 16,
    fontWeight: FONTS.semibold,
  },
  saveButton: {
    backgroundColor: COLORS.cyan,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: "center",
    marginTop: SPACING.md,
  },
  saveButtonDisabled: {
    backgroundColor: COLORS.gray600,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: FONTS.bold,
  },
});
