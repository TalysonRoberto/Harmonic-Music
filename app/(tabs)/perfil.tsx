import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { WaveBackground } from "../../components/ui/WaveBackground";
import { carregarPerfil, salvarPerfil } from "../../lib/storage";
import { COLORS } from "../../lib/theme";
import type { PerfilUsuario } from "../../lib/types";

export default function PerfilScreen() {
  const [nome, setNome] = useState("");
  const [fotoUri, setFotoUri] = useState<string | undefined>();
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    carregarPerfil().then((perfil) => {
      if (perfil) {
        setNome(perfil.nome);
        setFotoUri(perfil.fotoUri);
      }
    });
  }, []);

  async function escolherFoto() {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissao.granted) {
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultado.canceled && resultado.assets[0]?.uri) {
      setFotoUri(resultado.assets[0].uri);
      setSalvo(false);
    }
  }

  async function handleSalvar() {
    await salvarPerfil({ nome: nome.trim(), fotoUri });
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2000);
  }

  return (
    <SafeAreaView style={styles.container}>
      <WaveBackground />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>Perfil</Text>

        <View style={styles.avatarSection}>
          <TouchableOpacity onPress={escolherFoto} style={styles.avatar}>
            {fotoUri ? (
              <Image source={{ uri: fotoUri }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarPlaceholder}>🎵</Text>
            )}
          </TouchableOpacity>
          <Text style={styles.avatarHint}>Toque para escolher uma foto</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            value={nome}
            onChangeText={(text) => {
              setNome(text);
              setSalvo(false);
            }}
            placeholder="Seu nome"
            placeholderTextColor={COLORS.white30}
            style={styles.input}
          />

          <TouchableOpacity onPress={handleSalvar} style={styles.saveButton} activeOpacity={0.8}>
            <Text style={styles.saveText}>{salvo ? "Salvo!" : "Salvar alterações"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  header: {
    textAlign: "center",
    color: COLORS.gold,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 4,
    marginTop: 24,
    marginBottom: 32,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: COLORS.white8,
    borderWidth: 2,
    borderColor: "rgba(212,175,55,0.4)",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarPlaceholder: {
    fontSize: 40,
  },
  avatarHint: {
    color: COLORS.white50,
    fontSize: 12,
    marginTop: 12,
  },
  form: {
    paddingHorizontal: 24,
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
    marginBottom: 24,
  },
  saveButton: {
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
