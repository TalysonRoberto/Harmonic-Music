import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import YoutubeIframe from "react-native-youtube-iframe";
import { Header } from "../ui/Header";
import { CampoHarmonico } from "../harmonico/CampoHarmonico";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import { calcularCampoHarmonico, extrairVideoId } from "../../lib/musica";
import type { Musica } from "../../lib/types";

interface ItemMusicaProps {
  musica: Musica;
  onExcluir: (id: string) => void;
  onEditar: (musica: Musica) => void;
}

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export function ItemMusica({ musica, onExcluir, onEditar }: ItemMusicaProps) {
  const [expandido, setExpandido] = useState(false);

  const toggleExpandir = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandido(!expandido);
  };

  const videoId = extrairVideoId(musica.link || "");
  const acordes = calcularCampoHarmonico(musica.nota, musica.acidente, musica.modo);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpandir} activeOpacity={0.8}>
        <View style={styles.info}>
          <Text style={styles.nome}>{musica.nome}</Text>
          <Text style={styles.tonalidade}>{musica.tonalidade}</Text>
          {musica.link ? (
            <Text style={styles.link} numberOfLines={1}>
              {musica.link}
            </Text>
          ) : null}
        </View>
        <View style={styles.arrowContainer}>
          <Text style={[styles.arrow, expandido && styles.arrowUp]}>⌄</Text>
        </View>
      </TouchableOpacity>

      {expandido && (
        <View style={styles.expandedContent}>
          {videoId ? (
            <View style={styles.videoContainer}>
              <YoutubeIframe
                height={200}
                videoId={videoId}
                play={false}
                webViewStyle={styles.video}
              />
            </View>
          ) : null}

          <View style={styles.harmonicContainer}>
            <CampoHarmonico acordes={acordes} />
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={() => onEditar(musica)}
            >
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => onExcluir(musica.id)}
            >
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.lg,
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: FONTS.bold,
    color: COLORS.white,
    marginBottom: 2,
  },
  tonalidade: {
    fontSize: 13,
    color: COLORS.pink,
    marginBottom: 2,
  },
  link: {
    fontSize: 12,
    color: COLORS.gray500,
  },
  arrowContainer: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  arrow: {
    fontSize: 24,
    color: COLORS.gray400,
    lineHeight: 24,
  },
  arrowUp: {
    transform: [{ rotate: "180deg" }],
  },
  expandedContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  videoContainer: {
    borderRadius: BORDER_RADIUS.md,
    overflow: "hidden",
    marginBottom: SPACING.lg,
  },
  video: {
    borderRadius: BORDER_RADIUS.md,
  },
  harmonicContainer: {
    marginBottom: SPACING.lg,
  },
  actions: {
    flexDirection: "row",
    gap: SPACING.md,
  },
  actionButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: COLORS.cyan,
  },
  editButtonText: {
    color: COLORS.white,
    fontWeight: FONTS.bold,
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: COLORS.pink,
  },
  deleteButtonText: {
    color: COLORS.white,
    fontWeight: FONTS.bold,
    fontSize: 14,
  },
});
