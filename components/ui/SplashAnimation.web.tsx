import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { COLORS, FONTS } from "../../lib/theme";

interface SplashAnimationProps {
  onFinish: () => void;
  duration?: number;
}

export function SplashAnimation({ onFinish, duration = 2500 }: SplashAnimationProps) {
  const [isReady, setIsReady] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsReady(true);
    timerRef.current = setTimeout(() => {
      onFinish();
    }, duration);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [onFinish, duration]);

  return (
    <View style={styles.container}>
      {isReady && (
        <DotLottieReact
          src={require("../../assets/animations/splash.json")}
          autoplay
          loop={false}
          style={styles.animation}
        />
      )}
      <Text style={styles.title}>HARMONIC</Text>
      <Text style={styles.subtitle}>MUSIC</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
  },
  animation: {
    width: 220,
    height: 220,
  },
  title: {
    marginTop: 32,
    fontSize: 30,
    fontWeight: FONTS.bold,
    color: COLORS.cyan,
    letterSpacing: 6,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.pink,
    letterSpacing: 8,
    marginTop: 4,
  },
});
