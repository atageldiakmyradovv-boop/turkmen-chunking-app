import React from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, useFonts } from '@expo-google-fonts/nunito';
import { I18nextProvider, useTranslation } from 'react-i18next';
import i18n from './i18n';
import { LearningPath } from './components/LearningPath';
import { ExerciseScreen } from './components/ExerciseScreen';
import type { Lesson } from './types';

function AppContent() {
  const { t } = useTranslation();
  const [lesson, setLesson] = React.useState<Lesson | null>(null);
  const [filmstrip, setFilmstrip] = React.useState(0);
  const [lives, setLives] = React.useState(5);
  const [streak] = React.useState(3);
  const languages = [{ code: 'tk', label: 'TK' }, { code: 'tr', label: 'TR' }, { code: 'en', label: 'EN' }];

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" backgroundColor="#FFF9F0" />
    <View style={styles.header}>
      <View><Text style={styles.brand}>{t('appTitle')}</Text><Text style={styles.tagline}>{t('tagline')}</Text></View>
      <View style={styles.languageRow} accessibilityLabel={t('language')}>
        {languages.map((language) => <Pressable key={language.code} onPress={() => { void i18n.changeLanguage(language.code); }} style={[styles.languageChip, i18n.resolvedLanguage === language.code && styles.activeLanguage]}>
          <Text style={[styles.languageText, i18n.resolvedLanguage === language.code && styles.activeLanguageText]}>{language.label}</Text>
        </Pressable>)}
      </View>
    </View>
    {lesson ? <ExerciseScreen lesson={lesson} onBack={() => setLesson(null)} onEarnFilmstrip={(points) => setFilmstrip((value) => value + points)} onLoseLife={() => setLives((value) => Math.max(0, value - 1))} /> : <LearningPath filmstrip={filmstrip} lives={lives} streak={streak} onSelectLesson={setLesson} />}
  </SafeAreaView>;
}

export default function App() {
  const [fontsLoaded] = useFonts({ Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold });
  if (!fontsLoaded) return <View style={styles.loading}><Text style={styles.brand}>Sözle</Text></View>;
  return <I18nextProvider i18n={i18n}><AppContent /></I18nextProvider>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF9F0' }, header: { paddingHorizontal: 19, paddingTop: 7, paddingBottom: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, brand: { color: '#302747', fontSize: 24, fontWeight: '900' }, tagline: { color: '#877E91', fontSize: 10, marginTop: 1, maxWidth: 190 }, languageRow: { flexDirection: 'row', gap: 4, backgroundColor: '#EEE8F4', padding: 4, borderRadius: 12 }, languageChip: { paddingHorizontal: 8, paddingVertical: 6, borderRadius: 9 }, activeLanguage: { backgroundColor: '#FFFFFF' }, languageText: { color: '#877E91', fontSize: 10, fontWeight: '800' }, activeLanguageText: { color: '#5D43A1' }, loading: { flex: 1, backgroundColor: '#FFF9F0', alignItems: 'center', justifyContent: 'center' }
});
