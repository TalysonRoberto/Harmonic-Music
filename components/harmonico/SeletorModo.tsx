import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { COLORS } from "../../lib/theme";
import type { Modo } from "../../lib/types";

const OPCOES: { valor: Modo; label: string }[] = [
  { valor: "maior", label: "Maior" },
  { valor: "menor", label: "Menor" },
];

interface SeletorModoProps {
  modo: Modo;
  onChange: (modo: Modo) => void;
}

export function SeletorModo({ modo, onChange }: SeletorModoProps) {
  return (
    <View style={styles.container}>
      {OPCOES.map((op) => {
        const selecionada = op.valor === modo;
        return (
          <TouchableOpacity
            key={op.valor}
            onPress={() => onChange(op.valor)}
            accessibilityLabel={`Modo ${op.label}`}
            style={[styles.button, selecionada && styles.buttonSelected]}
          >
            <Text style={[styles.text, selecionada && styles.textSelected]}>{op.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: COLORS.white10,
    backgroundColor: "transparent",
  },
  buttonSelected: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white60,
  },
  textSelected: {
    color: COLORS.dark900,
  },
});
