import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from "../../lib/theme";
import { NOTAS, NOMES_NOTAS } from "../../lib/musica";
import type { Nota } from "../../lib/types";

interface SeletorNotaProps {
  nota: Nota;
  onChange: (nota: Nota) => void;
}

export function SeletorNota({ nota, onChange }: SeletorNotaProps) {
  return (
    <View style={styles.container}>
      {NOTAS.map((n) => (
        <TouchableOpacity
          key={n}
          style={[styles.button, nota === n && styles.selected]}
          onPress={() => onChange(n)}
        >
          <Text style={[styles.noteText, nota === n && styles.selectedText]}>{n}</Text>
          <Text style={[styles.nameText, nota === n && styles.selectedNameText]}>
            {NOMES_NOTAS[n].toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: SPACING.sm,
    justifyContent: "center",
  },
  button: {
    width: 44,
    height: 56,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.gray700,
    justifyContent: "center",
    alignItems: "center",
  },
  selected: {
    backgroundColor: COLORS.cyan,
  },
  noteText: {
    fontSize: 18,
    fontWeight: FONTS.bold,
    color: COLORS.gray300,
  },
  selectedText: {
    color: COLORS.white,
  },
  nameText: {
    fontSize: 10,
    color: COLORS.gray500,
    marginTop: 2,
  },
  selectedNameText: {
    color: COLORS.gray100,
  },
});
