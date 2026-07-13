import React from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

export function WaveBackground() {
  const { width, height } = useWindowDimensions();

  return (
    <View style={[StyleSheet.absoluteFill, styles.container]} pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <Path
          d={`M0,${height * 0.15} C${width * 0.3},${height * 0.05} ${width * 0.7},${height * 0.25} ${width},${height * 0.12} L${width},0 L0,0 Z`}
          fill="rgba(212,175,55,0.08)"
        />
        <Path
          d={`M0,${height * 0.85} C${width * 0.25},${height * 0.95} ${width * 0.65},${height * 0.75} ${width},${height * 0.88} L${width},${height} L0,${height} Z`}
          fill="rgba(123,44,191,0.08)"
        />
        <Path
          d={`M0,${height * 0.92} C${width * 0.4},${height * 0.82} ${width * 0.8},${height * 1.02} ${width},${height * 0.9}`}
          fill="none"
          stroke="rgba(212,175,55,0.2)"
          strokeWidth="2"
        />
        <Path
          d={`M0,${height * 0.08} C${width * 0.35},${height * 0.18} ${width * 0.75},${height * -0.02} ${width},${height * 0.1}`}
          fill="none"
          stroke="rgba(123,44,191,0.2)"
          strokeWidth="2"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 0,
  },
});
