import { Stack } from 'expo-router';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar
        style="dark"
        backgroundColor="#F7F5EA"
        translucent={false}
      />

      <AnimatedSplashOverlay />

      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}