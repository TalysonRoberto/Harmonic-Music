import React, { useCallback, useState } from "react";
import { View, Text, FlatList, RefreshControl, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import { ItemMusica } from "../../components/biblioteca/ItemMusica";
import { WaveBackground } from "../../components/ui/WaveBackground";
import { carregarProgressoes, excluirProgressao } from "../../lib/storage";
import { COLORS } from "../../lib/theme";
import type { CampoHarmonicoSalvo } from "../../lib/types";

export default function BibliotecaScreen() {
  const router = useRouter();
  const [progressoes, setProgressoes] = useState<CampoHarmonicoSalvo[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const carregar = useCallback(async () => {
    const dados = await carregarProgressoes();
    setProgressoes(dados);
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function handleRefresh() {
    setRefreshing(true);
    await carregar();
    setRefreshing(false);
  }

  async function handleExcluir(id: string) {
    await excluirProgressao(id);
    await carregar();
  }

  function handlePress(item: CampoHarmonicoSalvo) {
    router.push({
      pathname: "/",
      params: {
        nota: item.nota,
        acidente: item.acidente,
        modo: item.modo,
      },
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <WaveBackground />
      <View style={styles.content}>
        <Text style={styles.header}>Biblioteca</Text>

        <FlatList
          data={progressoes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemMusica item={item} onPress={handlePress} onExcluir={handleExcluir} />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={COLORS.gold} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>
                Nenhuma progressão salva ainda.
              </Text>
              <Text style={styles.emptySubtext}>
                Salve um campo harmônico na tela Home para vê-lo aqui.
              </Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark900,
  },
  content: {
    flex: 1,
    zIndex: 10,
  },
  header: {
    textAlign: "center",
    color: COLORS.gold,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 4,
    marginTop: 24,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 32,
  },
  empty: {
    marginTop: 80,
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyText: {
    color: COLORS.white40,
    textAlign: "center",
    fontSize: 14,
  },
  emptySubtext: {
    color: COLORS.white30,
    textAlign: "center",
    fontSize: 12,
    marginTop: 8,
  },
});
