import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { COLORS } from "../../lib/theme";

interface ModalSalvarProps {
  visivel: boolean;
  onSalvar: (nomeMusica: string, link?: string) => void;
  onCancelar: () => void;
}

export function ModalSalvar({ visivel, onSalvar, onCancelar }: ModalSalvarProps) {
  const [nomeMusica, setNomeMusica] = useState("");
  const [link, setLink] = useState("");

  function handleSalvar() {
    if (!nomeMusica.trim()) return;
    onSalvar(nomeMusica.trim(), link.trim() || undefined);
    setNomeMusica("");
    setLink("");
  }

  function handleCancelar() {
    setNomeMusica("");
    setLink("");
    onCancelar();
  }

  return (
    <Modal visible={visivel} transparent animationType="fade" onRequestClose={handleCancelar}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <View style={styles.card}>
          <Text style={styles.heading}>Salvar progressão</Text>

          <Text style={styles.label}>Nome da música *</Text>
          <TextInput
            value={nomeMusica}
            onChangeText={setNomeMusica}
            placeholder="Ex.: Imagine - John Lennon"
            placeholderTextColor={COLORS.white30}
            style={styles.input}
          />

          <Text style={styles.label}>Link do YouTube ou Spotify</Text>
          <TextInput
            value={link}
            onChangeText={setLink}
            placeholder="https://..."
            placeholderTextColor={COLORS.white30}
            autoCapitalize="none"
            keyboardType="url"
            style={styles.input}
          />

          <View style={styles.actions}>
            <TouchableOpacity onPress={handleCancelar} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSalvar}
              disabled={!nomeMusica.trim()}
              style={[styles.saveButton, !nomeMusica.trim() && styles.saveButtonDisabled]}
            >
              <Text
                style={[styles.saveText, !nomeMusica.trim() && styles.saveTextDisabled]}
              >
                Salvar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 24,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    borderRadius: 24,
    padding: 24,
    backgroundColor: "rgba(21,21,31,0.95)",
    borderWidth: 1,
    borderColor: COLORS.white10,
  },
  heading: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  label: {
    color: COLORS.white60,
    fontSize: 12,
    marginBottom: 4,
  },
  input: {
    width: "100%",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    color: COLORS.white,
    backgroundColor: COLORS.white10,
    marginBottom: 16,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.white10,
    alignItems: "center",
  },
  cancelText: {
    color: COLORS.white,
    fontWeight: "600",
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.gold,
    alignItems: "center",
  },
  saveButtonDisabled: {
    backgroundColor: COLORS.white10,
  },
  saveText: {
    color: COLORS.dark900,
    fontWeight: "600",
  },
  saveTextDisabled: {
    color: COLORS.white50,
  },
});
