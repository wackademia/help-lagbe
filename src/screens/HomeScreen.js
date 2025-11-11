import React from "react";
import { View, Text, TouchableOpacity, FlatList, TextInput, StyleSheet } from "react-native";
import { theme } from "../theme";
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSequence, FadeInDown } from "react-native-reanimated";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AnimatedHero from "../components/AnimatedHero";
import { client } from "../api/client";
import { useQuery } from "react-query";

export default function HomeScreen({ navigation }) {
  const { data: categories = [], isLoading: loading, error } = useQuery({
    queryKey: ["categories"],
    queryFn: () => client.getCategories(),
  });

  const scale = useSharedValue(1);
  const ctaStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const pulse = () => {
    scale.value = withSequence(withTiming(1.06, { duration: 160 }), withTiming(1, { duration: 160 }));
  };

  // Data fetching handled by React Query above

  const renderCategory = ({ item, index }) => {
    return (
      <Animated.View entering={FadeInDown.duration(450).delay((index ?? 0) * 70)}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Categories", { category: item })}
          style={styles.card}
          activeOpacity={0.85}
        >
          <View style={styles.iconBox}>
            <MaterialCommunityIcons name="star-shooting" size={22} color="#16a34a" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>{item.description}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color="#9ca3af" />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <AnimatedHero>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search service or location (e.g. Banani, Dhanmondi)"
            placeholderTextColor={theme.colors.muted}
          />
        </View>
        <Animated.View style={ctaStyle}>
          <TouchableOpacity
            onPress={() => {
              pulse();
              navigation.navigate("PostTask");
            }}
            style={styles.cta}
            activeOpacity={0.9}
          >
            <MaterialCommunityIcons name="plus-circle" size={20} color={theme.colors.overlayText} />
            <Text style={styles.ctaText}>Post a Task</Text>
          </TouchableOpacity>
        </Animated.View>
      </AnimatedHero>


      <View style={styles.contentWrap}>
        <Text style={styles.sectionTitle}>Popular Categories</Text>
        {loading && <Text style={{ fontFamily: 'Inter_400Regular', color: theme.colors.muted }}>Loading...</Text>}
        {!!error && <Text style={{ fontFamily: 'Inter_400Regular', color: 'tomato' }}>{String(error)}</Text>}
        {!loading && !error && (
          <FlatList data={categories} keyExtractor={(i) => i.id} renderItem={renderCategory} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentWrap: {
    paddingHorizontal: 16,
    paddingTop: 20,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  searchBox: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    shadowColor: theme.shadow.color,
    shadowOpacity: theme.shadow.opacity,
    shadowRadius: theme.shadow.radius,
  },
  searchInput: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.inputBorder,
    borderWidth: 1,
    fontFamily: theme.fonts.regular,
  },
  cta: {
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  ctaText: {
    color: theme.colors.overlayText,
    fontFamily: theme.fonts.semibold,
    marginLeft: theme.spacing.sm,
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
    backgroundColor: '#dcfce7',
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
    marginTop: 2,
    fontFamily: theme.fonts.regular,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 12,
    color: theme.colors.text,
  },
});
