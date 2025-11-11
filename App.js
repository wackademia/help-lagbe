import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import CategoryScreen from "./src/screens/CategoryScreen";
import TaskDetailScreen from "./src/screens/TaskDetailScreen";
import PostTaskScreen from "./src/screens/PostTaskScreen";
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { View, ActivityIndicator } from "react-native";
import { QueryClient, QueryClientProvider } from "react-query";
import Toast from "react-native-toast-message";

const Stack = createNativeStackNavigator();

export default function App() {
  const queryClient = React.useMemo(() => new QueryClient(), []);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerTitleStyle: { fontFamily: "Inter_700Bold" },
            headerTintColor: "#111827",
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Help Lagbe" }} />
          <Stack.Screen name="Categories" component={CategoryScreen} />
          <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: "Service Details" }} />
          <Stack.Screen name="PostTask" component={PostTaskScreen} options={{ title: "Post a Task" }} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </QueryClientProvider>
  );
}
