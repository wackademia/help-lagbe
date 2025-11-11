import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming } from "react-native-reanimated";
import { theme } from "../theme";
import { client } from "../api/client";
import { useMutation } from "react-query";
import Toast from "react-native-toast-message";

export default function PostTaskScreen({ route }) {
  const presetTitle = route?.params?.presetTitle || "";
  const [title, setTitle] = useState(presetTitle);
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");

  const mutation = useMutation({
    mutationFn: (payload) => client.postTask(payload),
    onSuccess: (result) => {
      Toast.show({ type: "success", text1: "Posted!", text2: `Task ID: ${result.id}` });
      setTitle("");
      setLocation("");
      setBudget("");
      setDetails("");
    },
    onError: (e) => {
      Toast.show({ type: "error", text1: "Error", text2: e?.message || "Failed to post task." });
    },
  });

  const handleSubmit = () => {
    const payload = { title, location, budget, details };
    mutation.mutate(payload);
  };

  const scale = useSharedValue(1);
  const ctaStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const pulse = () => {
    scale.value = withSequence(withTiming(1.04, { duration: 140 }), withTiming(1, { duration: 140 }));
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <LinearGradient colors={["#ecfccb", "#f0fdf4"]} style={{ paddingVertical: 16 }}>
        <View style={styles.contentWrap}>
          <Text style={styles.headerTitle}>Post a Task</Text>
          <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Task Title (e.g. Tutor for Class 7)"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.input}
            placeholder="Location (e.g. Dhanmondi, Dhaka)"
            value={location}
            onChangeText={setLocation}
          />
          <TextInput
            style={styles.input}
            placeholder="Budget (e.g. 500, 3000/mo)"
            value={budget}
            onChangeText={setBudget}
          />
          <TextInput
            style={[styles.input, { height: 112 }]}
            placeholder="Details..."
            multiline
            value={details}
            onChangeText={setDetails}
          />
            <Animated.View style={ctaStyle}>
              <TouchableOpacity
                onPress={() => {
                  pulse();
                  handleSubmit();
                }}
                style={styles.cta}
                activeOpacity={0.9}
              >
              <Text style={styles.ctaText}>{mutation.isLoading ? 'Submitting...' : 'Submit'}</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  contentWrap: {
    paddingHorizontal: 16,
    paddingTop: 24,
    width: '100%',
    maxWidth: theme.layout.maxWidth,
    alignSelf: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: theme.fonts.bold,
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  input: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.inputBorder,
    borderWidth: 1,
    marginBottom: theme.spacing.md,
    fontFamily: theme.fonts.regular,
  },
  cta: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  ctaText: {
    color: theme.colors.overlayText,
    fontFamily: theme.fonts.semibold,
  },
});
