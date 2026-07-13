import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { NOMES_NOTAS, SIMBOLOS_ACIDENTE } from "../../lib/musica";
import { COLORS } from "../../lib/theme";
import type { CampoHarmonicoSalvo } from "../../lib/types";

interface ItemMusicaProps {
  item: CampoHarmonicoSalvo;
  onPress: (item: CampoHarmonicoSalvo) => void;
  onExcluir: (id: string) => void;
}

export function ItemMusica({ item, onPress, onExcluir }: ItemMusicaProps) {
  const tonalidade = `${NOMES_NOTAS[item.nota]}${SIMBOLOS_ACIDENTE[item.acidente]} ${
    item.modo === "maior" ? "Maior" : "Menor"
  }`;

  return (
    <TouchableOpacity onPress={() => onPress(item)} style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nomeMusica}</Text>
        <Text style={styles.tonalidade}>{tonalidade}</Text>
        {item.link ? (
          <Text style={styles.link} numberOfLines={1}>
            {item.link}
          </Text>
        ) : null}
      </View>
      <TouchableOpacity
        onPress={() => onExcluir(item.id)}
        style={styles.deleteButton}
        accessibilityLabel="Excluir progressão"
      >
        <Text style={styles.deleteText}>Excluir</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  info: {
    flex: 1,
  },
  nome: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "600",
  },
  tonalidade: {
    color: COLORS.gold,
    fontSize: 12,
    marginTop: 2,
  },
  link: {
    color: COLORS.white40,
    fontSize: 11,
    marginTop: 4,
  },
  deleteButton: {
    marginLeft: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: COLORS.red20,
  },
  deleteText: {
    color: COLORS.red,
    fontSize: 11,
    fontWeight: "600",
  },
});
