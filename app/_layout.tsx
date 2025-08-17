import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Gatinhos" }} />
      <Stack.Screen name="detail" options={{ title: "Detalhes" }} />
    </Stack>
  );
}
