import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useFocusEffect } from "expo-router";
import { Header } from "../../components/ui/Header";
import { obterPerfil, salvarPerfil } from "../../lib/storage";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import type { Perfil } from "../../lib/types";

export default function PerfilScreen() {
  const [nome, setNome] = useState("");
  const [foto, setFoto] = useState<string | null>(null);
  const [refreshHeader, setRefreshHeader] = useState(0);

  const carregar = useCallback(async () => {
    const perfil = await obterPerfil();
    if (perfil) {
      setNome(perfil.nome || "");
      setFoto(perfil.foto || null);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
      setRefreshHeader((prev) => prev + 1);
    }, [carregar])
  );

  async function handleEscolherFoto() {
    if (Platform.OS === "web") {
      escolherFotoWeb();
      return;
    }

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão necessária", "Precisamos acessar sua galeria para escolher uma foto.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
      base64: false,
    });

    if (!result.canceled && result.assets.length > 0) {
      setFoto(result.assets[0].uri);
    }
  }

  function escolherFotoWeb() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFoto(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }

  async function handleSalvar() {
    const perfil: Perfil = {
      nome: nome.trim(),
      foto: foto || undefined,
    };
    await salvarPerfil(perfil);
    setRefreshHeader((prev) => prev + 1);
    Alert.alert("Sucesso", "Perfil salvo com sucesso!");
  }

  return (
    <View style={styles.container}>
      <Header title="Perfil" key={refreshHeader} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity style={styles.photoContainer} onPress={handleEscolherFoto} activeOpacity={0.8}>
          {foto ? (
            <Image source={{ uri: foto }} style={styles.photo} />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoPlaceholderText}>?</Text>
            </View>
          )}
          <View style={styles.cameraButton}>
            <View style={styles.cameraInner} />
          </View>
        </TouchableOpacity>

        <Text style={styles.photoHint}>Toque para escolher uma foto</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome"
            placeholderTextColor={COLORS.gray500}
            autoCapitalize="words"
          />
        </View>

        <TouchableOpacity
          style={[styles.saveButton, !nome.trim() && styles.saveButtonDisabled]}
          onPress={handleSalvar}
          disabled={!nome.trim()}
        >
          <Text style={styles.saveButtonText}>SALVAR ALTERAÇÃO</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingTop: SPACING.xxxl,
    paddingBottom: SPACING.xxxl,
    alignItems: "center",
  },
  photoContainer: {
    width: 140,
    height: 140,
    borderRadius: BORDER_RADIUS.full,
    position: "relative",
    marginBottom: SPACING.lg,
  },
  photo: {
    width: "100%",
    height: "100%",
    borderRadius: BORDER_RADIUS.full,
    resizeMode: "cover",
  },
  photoPlaceholder: {
    width: "100%",
    height: "100%",
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.gray700,
    justifyContent: "center",
    alignItems: "center",
  },
  photoPlaceholderText: {
    fontSize: 48,
    color: COLORS.gray500,
    fontWeight: FONTS.bold,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    left: "50%",
    marginLeft: -20,
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.pink,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: COLORS.background,
  },
  cameraInner: {
    width: 16,
    height: 16,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.background,
  },
  photoHint: {
    fontSize: 13,
    color: COLORS.gray400,
    marginBottom: SPACING.xxxl,
  },
  field: {
    width: "100%",
    marginBottom: SPACING.xxxl,
  },
  label: {
    fontSize: 13,
    color: COLORS.gray300,
    marginBottom: SPACING.sm,
  },
  input: {
    width: "100%",
    backgroundColor: COLORS.gray700,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    color: COLORS.white,
    fontSize: 15,
  },
  saveButton: {
    width: "100%",
    backgroundColor: COLORS.cyan,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: "center",
    marginTop: SPACING.xl,
  },
  saveButtonDisabled: {
    backgroundColor: COLORS.gray600,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: FONTS.bold,
    letterSpacing: 1,
  },
});
