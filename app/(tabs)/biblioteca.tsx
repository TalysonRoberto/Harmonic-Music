import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, StyleSheet, Alert } from "react-native";
import { useFocusEffect } from "expo-router";
import { Header } from "../../components/ui/Header";
import { ItemMusica } from "../../components/biblioteca/ItemMusica";
import { listarMusicas, excluirMusica } from "../../lib/storage";
import { COLORS, SPACING, FONTS } from "../../lib/theme";
import type { Musica } from "../../lib/types";

export default function BibliotecaScreen() {
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [refreshHeader, setRefreshHeader] = useState(0);

  const carregar = useCallback(async () => {
    const lista = await listarMusicas();
    setMusicas(lista);
    setRefreshHeader((prev) => prev + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function handleExcluir(id: string) {
    Alert.alert("Excluir", "Deseja remover esta música da biblioteca?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          await excluirMusica(id);
          await carregar();
        },
      },
    ]);
  }

  function handleEditar(musica: Musica) {
    // TODO: implementar edição em próxima iteração
    Alert.alert("Editar", `Edição de "${musica.nome}" será implementada em breve.`);
  }

  return (
    <View style={styles.container}>
      <Header title="Biblioteca" key={refreshHeader} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {musicas.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>Biblioteca vazia</Text>
            <Text style={styles.emptyText}>
              Salve campos harmônicos na tela Home para vê-los aqui.
            </Text>
          </View>
        ) : (
          musicas.map((musica) => (
            <ItemMusica
              key={musica.id}
              musica={musica}
              onExcluir={handleExcluir}
              onEditar={handleEditar}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xxxl * 2,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: FONTS.bold,
    color: COLORS.white,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.gray500,
    textAlign: "center",
    paddingHorizontal: SPACING.xxxl,
  },
});
