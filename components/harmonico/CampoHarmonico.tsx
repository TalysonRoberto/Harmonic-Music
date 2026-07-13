import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { calcularCampoHarmonico, NOMES_NOTAS, SIMBOLOS_ACIDENTE } from "../../lib/musica";
import { COLORS } from "../../lib/theme";
import type { Acidente, Modo, Nota } from "../../lib/types";
import { CardAcorde } from "./CardAcorde";

interface CampoHarmonicoProps {
  nota: Nota;
  acidente: Acidente;
  modo: Modo;
}

export function CampoHarmonico({ nota, acidente, modo }: CampoHarmonicoProps) {
  const acordes = React.useMemo(
    () => calcularCampoHarmonico(nota, acidente, modo),
    [nota, acidente, modo]
  );

  const titulo = `${NOMES_NOTAS[nota]}${SIMBOLOS_ACIDENTE[acidente]} ${modo === "maior" ? "Maior" : "Menor"}`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{titulo}</Text>
      <FlatList
        data={acordes}
        keyExtractor={(item) => item.grau}
        numColumns={3}
        scrollEnabled={false}
        renderItem={({ item }) => <CardAcorde acorde={item} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    marginTop: 16,
  },
  title: {
    textAlign: "center",
    color: COLORS.goldLight,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  listContent: {
    alignItems: "center",
  },
});
