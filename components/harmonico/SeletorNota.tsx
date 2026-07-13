import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { NOMES_NOTAS, NOTAS } from "../../lib/musica";
import { COLORS } from "../../lib/theme";
import type { Nota } from "../../lib/types";

interface SeletorNotaProps {
  nota: Nota;
  onChange: (nota: Nota) => void;
}

export function SeletorNota({ nota, onChange }: SeletorNotaProps) {
  return (
    <View style={styles.container}>
      {NOTAS.map((n) => {
        const selecionada = n === nota;
        return (
          <TouchableOpacity
            key={n}
            onPress={() => onChange(n)}
            accessibilityLabel={`Nota ${NOMES_NOTAS[n]}`}
            style={[styles.button, selecionada && styles.buttonSelected]}
          >
            <Text style={[styles.letter, selecionada && styles.textSelected]}>{n}</Text>
            <Text style={[styles.label, selecionada && styles.labelSelected]}>
              {NOMES_NOTAS[n]}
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
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 8,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9999,
    width: 48,
    height: 56,
    backgroundColor: COLORS.white10,
    marginHorizontal: 4,
  },
  buttonSelected: {
    backgroundColor: COLORS.teal,
  },
  letter: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.white,
  },
  textSelected: {
    color: COLORS.dark900,
  },
  label: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 2,
    color: COLORS.white60,
  },
  labelSelected: {
    color: "rgba(11,11,15,0.8)",
  },
});
