import React from "react";
import { View, StyleSheet } from "react-native";
import { CardAcorde } from "./CardAcorde";
import type { AcordeCampo } from "../../lib/types";

interface CampoHarmonicoProps {
  acordes: AcordeCampo[];
}

export function CampoHarmonico({ acordes }: CampoHarmonicoProps) {
  return (
    <View style={styles.container}>
      {acordes.map((acorde, index) => (
        <View key={index} style={styles.cardWrapper}>
          <CardAcorde acorde={acorde} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  cardWrapper: {
    width: "31%",
  },
});
