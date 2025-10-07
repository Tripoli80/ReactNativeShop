import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider } from './src/context';
import { AppNavigator } from './src/navigation';
import { ErrorBoundary } from './src/components';

export default function App() {
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <CartProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </CartProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
