import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { COLORS } from "../../lib/theme";
import type { AcordeCampo } from "../../lib/types";

interface CardAcordeProps {
  acorde: AcordeCampo;
}

export function CardAcorde({ acorde }: CardAcordeProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.grau}>{acorde.grau}</Text>
      <Text style={styles.cifra}>{acorde.cifra}</Text>
      <Text style={styles.qualidade}>{acorde.qualidade}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 8,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 80,
    flex: 1,
    backgroundColor: COLORS.white8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  grau: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 4,
  },
  cifra: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  qualidade: {
    color: COLORS.white50,
    fontSize: 10,
    marginTop: 4,
    textAlign: "center",
  },
});
