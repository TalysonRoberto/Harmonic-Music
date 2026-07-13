import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { SIMBOLOS_ACIDENTE } from "../../lib/musica";
import { COLORS } from "../../lib/theme";
import type { Acidente } from "../../lib/types";

const OPCOES: { valor: Acidente; label: string }[] = [
  { valor: "natural", label: "Natural" },
  { valor: "sustenido", label: "Sustenido" },
  { valor: "bemol", label: "Bemol" },
];

interface SeletorAcidenteProps {
  acidente: Acidente;
  onChange: (acidente: Acidente) => void;
}

export function SeletorAcidente({ acidente, onChange }: SeletorAcidenteProps) {
  return (
    <View style={styles.container}>
      {OPCOES.map((op) => {
        const selecionada = op.valor === acidente;
        return (
          <TouchableOpacity
            key={op.valor}
            onPress={() => onChange(op.valor)}
            accessibilityLabel={op.label}
            style={[styles.button, selecionada && styles.buttonSelected]}
          >
            <Text style={[styles.text, selecionada && styles.textSelected]}>
              {SIMBOLOS_ACIDENTE[op.valor]} {op.label}
            </Text>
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
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: COLORS.white10,
    backgroundColor: "transparent",
  },
  buttonSelected: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.purple,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.white60,
  },
  textSelected: {
    color: COLORS.white,
  },
});
