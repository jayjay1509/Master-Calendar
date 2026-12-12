import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../state/AppProvider';
import { translate } from '../i18n/translations';

export function useUI() {
  const { data } = useApp();
  const dark = data.preferences.theme === 'dark';
  const colors = dark
    ? { background: '#11251F', surface: '#1B332A', ink: '#F1F4ED', muted: '#BCCDC0', line: '#3E5749', accent: '#B9E8CC', onAccent: '#163B2B', soft: '#294A39', danger: '#FFB4A5' }
    : { background: '#F5F5EF', surface: '#FFFFFF', ink: '#19392D', muted: '#52675B', line: '#DAE2D8', accent: '#216854', onAccent: '#FFFFFF', soft: '#E5EEE4', danger: '#A73322' };
  return { colors, dark, preferences: data.preferences, t: (key: Parameters<typeof translate>[1]) => translate(data.preferences.language, key) };
}

export function Page({ children }: React.PropsWithChildren) {
  const { colors } = useUI();
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>{children}</ScrollView>
  </SafeAreaView>;
}

type ButtonProps = { label: string; accessibilityLabel?: string; onPress: () => void; secondary?: boolean; danger?: boolean; disabled?: boolean; selected?: boolean };
export function Button({ label, accessibilityLabel, onPress, secondary, danger, disabled, selected }: ButtonProps) {
  const { colors } = useUI();
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? label} accessibilityState={{ disabled, ...(selected === undefined ? {} : { selected }) }}
    disabled={disabled} onPress={onPress}
    style={({ pressed }) => [styles.button, { backgroundColor: secondary ? colors.surface : colors.accent, borderColor: danger ? colors.danger : colors.line, opacity: disabled ? 0.5 : pressed ? 0.75 : 1 }]}>
    <Text style={[styles.buttonText, { color: danger ? colors.danger : secondary ? colors.ink : colors.onAccent }]}>{label}</Text>
  </Pressable>;
}

export function Heading({ children }: React.PropsWithChildren) {
  const { colors } = useUI();
  return <Text accessibilityRole="header" style={[styles.heading, { color: colors.ink }]}>{children}</Text>;
}

export function Notice({ children, error = false }: React.PropsWithChildren<{ error?: boolean }>) {
  const { colors } = useUI();
  return <View style={[styles.notice, { backgroundColor: colors.soft }]}><Text accessibilityRole={error ? 'alert' : 'text'} accessibilityLiveRegion={error ? 'polite' : 'none'} style={[styles.body, { color: error ? colors.danger : colors.ink }]}>{children}</Text></View>;
}

export const styles = StyleSheet.create({
  page: { flexGrow: 1, width: '100%', maxWidth: 760, alignSelf: 'center', padding: 24, gap: 22, paddingBottom: 40 },
  heading: { fontSize: 32, lineHeight: 40, fontWeight: '700', letterSpacing: -0.7 },
  body: { fontSize: 17, lineHeight: 26 },
  small: { fontSize: 15, lineHeight: 22 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  button: { minHeight: 52, borderWidth: 1, borderRadius: 16, paddingHorizontal: 20, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 17, lineHeight: 24, fontWeight: '600', textAlign: 'center' },
  notice: { padding: 18, borderRadius: 18 },
  card: { padding: 20, borderRadius: 20, borderWidth: 1, gap: 10 },
  field: { minHeight: 54, borderWidth: 1, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 18 },
  label: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
});
