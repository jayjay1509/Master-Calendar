import React, { useState } from 'react';
import { PreferencesProvider } from './src/themes/PreferencesContext';
import { ThemeProvider } from './src/themes/ThemeContext';
import { HomeScreen } from './src/components/HomeScreen';
import { SettingsScreen } from './src/components/SettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'settings'>('home');

  return (
    <PreferencesProvider>
      <ThemeProvider>
        {currentScreen === 'home' ? (
          <HomeScreen onOpenSettings={() => setCurrentScreen('settings')} />
        ) : (
          <SettingsScreen onBack={() => setCurrentScreen('home')} />
        )}
      </ThemeProvider>
    </PreferencesProvider>
  );
}