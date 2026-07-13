import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SplashAnimation } from "../components/ui/SplashAnimation";
import { inicializarStorage } from "../lib/storage";

export default function RootLayout() {
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    inicializarStorage().catch(() => {});
  }, []);

  if (carregando) {
    return (
      <SafeAreaProvider>
        <SplashAnimation onFinish={() => setCarregando(false)} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
