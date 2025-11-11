import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { theme } from "../theme";
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withTiming } from "react-native-reanimated";
import { client } from "../api/client";
import { useQuery } from "react-query";

const servicesByCategory = {};

// No images needed; use an animated gradient header for a clean look

export default function CategoryScreen({ route, navigation }) {
  const { category } = route.params;
  const { data: services = [], isLoading: loading, error } = useQuery({
    queryKey: ["services", category.name],
    queryFn: () => client.getServices(category.name),
  });

  const titleY = useSharedValue(-10);
  const titleOp = useSharedValue(0);
  const subY = useSharedValue(10);
  const subOp = useSharedValue(0);

  React.useEffect(() => {
    titleY.value = withTiming(0, { duration: 500 });
    titleOp.value = withTiming(1, { duration: 500 });
    subY.value = withTiming(0, { duration: 700 });
    subOp.value = withTiming(1, { duration: 700 });
  }, []);

  const titleStyle = useAnimatedStyle(() => ({ transform: [{ translateY: titleY.value }], opacity: titleOp.value }));
  const subStyle = useAnimatedStyle(() => ({ transform: [{ translateY: subY.value }], opacity: subOp.value }));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ height: 220 }}>
        <LinearGradient colors={["#0b1220", "#111827", "#0b1220"]} style={{ flex: 1 }}>
          <View style={styles.headerWrap}>
            <Animated.Text style={[styles.headerTitle, titleStyle]}>{category.name}</Animated.Text>
            <Animated.Text style={[styles.headerSubtitle, subStyle]}>Explore curated services with great prices</Animated.Text>
          </View>
        </LinearGradient>
      </View>
      <View style={styles.contentWrap}>
      {loading && <Text style={{ color: theme.colors.muted, fontFamily: theme.fonts.regular }}>Loading...</Text>}
      {!!error && <Text style={{ color: 'tomato', fontFamily: theme.fonts.regular }}>{String(error)}</Text>}
      {!loading && !error && services.map((service, idx) => (
        <Animated.View key={service.id} entering={FadeInDown.duration(450).delay(idx * 70)}>
          <TouchableOpacity
            onPress={() => navigation.navigate("TaskDetail", { service })}
            style={styles.card}
            activeOpacity={0.85}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name="hammer-wrench" size={22} color="#6366f1" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{service.title}</Text>
              <Text style={styles.cardSubtitle}>{service.price}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={22} color="#9ca3af" />
          </TouchableOpacity>
        </Animated.View>
      ))}
      {!loading && !error && !services.length && (
        <Text style={{ color: theme.colors.muted, fontFamily: theme.fonts.regular }}>No services added yet.</Text>
      )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerWrap: {
    paddingHorizontal: 16,
    paddingTop: 32,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  headerTitle: {
    color: theme.colors.overlayText,
    fontSize: 24,
    fontFamily: theme.fonts.bold,
  },
  headerSubtitle: {
    color: theme.colors.overlayMuted,
    fontSize: 12,
    marginTop: 4,
    fontFamily: theme.fonts.regular,
  },
  contentWrap: {
    paddingHorizontal: 16,
    paddingTop: 24,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: '#e0e7ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  cardTitle: {
    fontFamily: theme.fonts.semibold,
    fontSize: 16,
  },
  cardSubtitle: {
    color: theme.colors.muted,
    fontSize: 12,
    marginTop: 4,
    fontFamily: theme.fonts.regular,
  },
});
