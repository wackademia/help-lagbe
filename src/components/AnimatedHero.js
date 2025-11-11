import React from "react";
import { View, Text } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";
import { theme } from "../theme";

const FloatingBlob = ({ delay = 0, size = 140, colors = ["#34d399", "#22c55e"], start = { x: 0, y: 0 } }) => {
  const x = useSharedValue(start.x);
  const y = useSharedValue(start.y);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  React.useEffect(() => {
    const animate = () => {
      x.value = withRepeat(
        withSequence(
          withTiming(10, { duration: 2400 }),
          withTiming(-6, { duration: 2400 })
        ),
        -1,
        true
      );
      y.value = withRepeat(
        withSequence(
          withTiming(-8, { duration: 2600 }),
          withTiming(6, { duration: 2600 })
        ),
        -1,
        true
      );
      scale.value = withRepeat(withSequence(withTiming(1.06, { duration: 2200 }), withTiming(0.98, { duration: 2200 })), -1, true);
      opacity.value = withRepeat(withSequence(withTiming(0.7, { duration: 2600 }), withTiming(0.5, { duration: 2600 })), -1, true);
    };
    const t = setTimeout(animate, delay);
    return () => clearTimeout(t);
  }, [delay]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          overflow: "hidden",
        },
        style,
      ]}
    >
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ flex: 1 }} />
    </Animated.View>
  );
};

export default function AnimatedHero({
  title = "Help Lagbe?",
  subtitle = "Book trusted people around Bangladesh.",
  children,
}) {
  const titleY = useSharedValue(-12);
  const titleOpacity = useSharedValue(0);
  const subY = useSharedValue(10);
  const subOpacity = useSharedValue(0);

  React.useEffect(() => {
    titleY.value = withTiming(0, { duration: 600 });
    titleOpacity.value = withTiming(1, { duration: 600 });
    subY.value = withTiming(0, { duration: 800 });
    subOpacity.value = withTiming(1, { duration: 800 });
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: titleY.value }],
    opacity: titleOpacity.value,
  }));
  const subStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: subY.value }],
    opacity: subOpacity.value,
  }));

  return (
    <View style={{ height: 320 }}>
      <LinearGradient colors={["#0b1220", "#111827", "#0b1220"]} style={{ flex: 1 }}>
        <View style={{ position: "absolute", right: 24, top: 40 }}>
          <FloatingBlob delay={120} size={130} colors={["#06b6d4", "#3b82f6"]} start={{ x: 0, y: 0 }} />
        </View>
        <View style={{ position: "absolute", left: 10, bottom: 20 }}>
          <FloatingBlob delay={600} size={160} colors={["#22c55e", "#16a34a"]} start={{ x: 0, y: 0 }} />
        </View>
        <View style={styles.inner}>
          <Animated.Text style={[styles.title, titleStyle]}>{title}</Animated.Text>
          <Animated.Text style={[styles.subtitle, subStyle]}>{subtitle}</Animated.Text>
          <View style={{ marginTop: theme.spacing.md }}>{children}</View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  inner: {
    paddingHorizontal: 16,
    paddingTop: 48,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  title: {
    color: theme.colors.overlayText,
    fontSize: 28,
    fontFamily: theme.fonts.bold,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    color: theme.colors.overlayMuted,
    fontSize: 13,
    marginTop: 8,
    maxWidth: 560,
    fontFamily: theme.fonts.regular,
  },
});
