import React from "react";
import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming } from "react-native-reanimated";
import { theme } from "../theme";

export default function TaskDetailScreen({ route, navigation }) {
  const { service } = route.params;
  const scale = useSharedValue(1);
  const ctaStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const pulse = () => {
    scale.value = withSequence(withTiming(1.05, { duration: 140 }), withTiming(1, { duration: 140 }));
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1555421689-43cad9d014c6?q=80&w=1600&auto=format&fit=crop" }}
        style={{ height: 240 }}
      >
        <LinearGradient colors={["rgba(0,0,0,0.6)", "rgba(0,0,0,0.2)", "transparent"]} style={{ flex: 1 }}>
          <View style={styles.headerWrap}>
            <Text style={styles.headerTitle}>{service.title}</Text>
            <Text style={styles.headerSubtitle}>Starting at {service.price}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>
      <View style={styles.contentWrap}>
        <Text style={styles.bodyText}>
          This is a sample service. In production, you would show worker list, ratings, and available times.
        </Text>
        <Animated.View style={ctaStyle}>
          <TouchableOpacity
            onPress={() => {
              pulse();
              navigation.navigate("PostTask", { presetTitle: service.title });
            }}
            style={styles.cta}
            activeOpacity={0.9}
          >
            <Text style={styles.ctaText}>Request This</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrap: {
    paddingHorizontal: 16,
    paddingTop: 40,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  headerTitle: {
    color: theme.colors.overlayText,
    fontSize: 22,
    fontFamily: theme.fonts.bold,
    marginBottom: 4,
  },
  headerSubtitle: {
    color: theme.colors.overlayMuted,
    fontFamily: theme.fonts.regular,
  },
  contentWrap: {
    paddingHorizontal: 16,
    paddingTop: 24,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  bodyText: {
    color: '#374151',
    marginBottom: 16,
    fontFamily: theme.fonts.regular,
  },
  cta: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    alignSelf: 'flex-start',
  },
  ctaText: {
    color: theme.colors.overlayText,
    fontFamily: theme.fonts.semibold,
  },
});
