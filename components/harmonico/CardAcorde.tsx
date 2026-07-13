import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import type { AcordeCampo } from "../../lib/types";

interface CardAcordeProps {
  acorde: AcordeCampo;
}

export function CardAcorde({ acorde }: CardAcordeProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.grau}>{acorde.grau}</Text>
      <Text style={styles.cifra}>{acorde.cifra}</Text>
      <Text style={styles.qualidade}>{acorde.qualidade}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 100,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  grau: {
    fontSize: 12,
    fontWeight: FONTS.medium,
    color: COLORS.cyan,
    marginBottom: SPACING.xs,
  },
  cifra: {
    fontSize: 26,
    fontWeight: FONTS.bold,
    color: COLORS.white,
    lineHeight: 32,
  },
  qualidade: {
    fontSize: 11,
    color: COLORS.gray400,
    marginTop: SPACING.xs,
  },
});
