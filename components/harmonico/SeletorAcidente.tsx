import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import type { Acidente } from "../../lib/types";

interface SeletorAcidenteProps {
  acidente: Acidente;
  onChange: (acidente: Acidente) => void;
}

export function SeletorAcidente({ acidente, onChange }: SeletorAcidenteProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, acidente === "sustenido" && styles.selected]}
        onPress={() => onChange("sustenido")}
      >
        <Text style={[styles.text, acidente === "sustenido" && styles.selectedText]}>#</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, acidente === "bemol" && styles.selected]}
        onPress={() => onChange("bemol")}
      >
        <Text style={[styles.text, acidente === "bemol" && styles.selectedText]}>b</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.gray700,
    justifyContent: "center",
    alignItems: "center",
  },
  selected: {
    backgroundColor: COLORS.cyan,
  },
  text: {
    fontSize: 20,
    fontWeight: FONTS.bold,
    color: COLORS.gray300,
  },
  selectedText: {
    color: COLORS.white,
  },
});
