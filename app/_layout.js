import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Root layout: one screen only (index), no header, light status bar text.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
