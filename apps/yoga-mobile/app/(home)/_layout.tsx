import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false, animationEnabled: false }} />
      <Stack.Screen name="poses" options={{ title: 'Poses', headerShown: true }} />
      <Stack.Screen name="inference" options={{ title: 'Inference', headerShown: true }} />
      <Stack.Screen name="profile" options={{ title: 'Profile', headerShown: true }} />
    </Stack>
  );
}
