import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import { obterPerfil } from "../../lib/storage";

interface HeaderProps {
  title: string;
  onMenuPress?: () => void;
}

export function Header({ title, onMenuPress }: HeaderProps) {
  const [foto, setFoto] = useState<string | null>(null);

  useEffect(() => {
    obterPerfil().then((perfil) => {
      if (perfil?.foto) setFoto(perfil.foto);
    });
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        <View style={styles.menuLines}>
          <View style={styles.line} />
          <View style={[styles.line, styles.lineMiddle]} />
          <View style={styles.line} />
        </View>
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.avatarContainer}>
        {foto ? (
          <Image source={{ uri: foto }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.background,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  menuLines: {
    justifyContent: "center",
    gap: 5,
  },
  line: {
    width: 24,
    height: 3,
    backgroundColor: COLORS.pink,
    borderRadius: 2,
  },
  lineMiddle: {
    width: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: FONTS.semibold,
    color: COLORS.cyan,
    letterSpacing: 0.5,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: COLORS.cyan,
  },
  avatar: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  avatarPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.gray700,
  },
});
