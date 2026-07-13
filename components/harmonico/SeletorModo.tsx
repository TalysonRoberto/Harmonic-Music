import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import type { Modo } from "../../lib/types";

interface SeletorModoProps {
  modo: Modo;
  onChange: (modo: Modo) => void;
}

export function SeletorModo({ modo, onChange }: SeletorModoProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, modo === "maior" && styles.selected]}
        onPress={() => onChange("maior")}
      >
        <Text style={[styles.text, modo === "maior" && styles.selectedText]}>M</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, modo === "menor" && styles.selected]}
        onPress={() => onChange("menor")}
      >
        <Text style={[styles.text, modo === "menor" && styles.selectedText]}>m</Text>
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
    fontSize: 18,
    fontWeight: FONTS.bold,
    color: COLORS.gray300,
  },
  selectedText: {
    color: COLORS.white,
  },
});
