import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { Category, Lesson } from '../types';
import { FilmstripIcon, TongueIcon, ClapperboardIcon } from './ThemeIcons';

type Props = {
  filmstrip: number;
  lives: number;
  streak: number;
  onSelectLesson: (lesson: Lesson) => void;
};

export function LearningPath({ filmstrip, lives, streak, onSelectLesson }: Props) {
  const { t } = useTranslation();
  const [category, setCategory] = React.useState<Category>('everyday');
  const list = lessonsFor(category);
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <View style={styles.stats}>
      <Stat icon={<FilmstripIcon color="#FA6B35" />} label={t('xp')} value={filmstrip} />
      <Stat icon={<TongueIcon color="#4C73D9" />} label={t('lives')} value={`${lives}/5`} />
      <Stat icon={<ClapperboardIcon color="#7A53C2" />} label={t('streak')} value={streak} />
    </View>
    <Text style={styles.headline}>{t('home')}</Text>
    <Text style={styles.subheading}>{t('tagline')}</Text>
    <View style={styles.tabs}>
      <CategoryTab title={t('everyday')} active={category === 'everyday'} onPress={() => setCategory('everyday')} />
      <CategoryTab title={t('movies')} active={category === 'movie'} onPress={() => setCategory('movie')} />
    </View>
    <View style={styles.path}>
      {list.map((lesson, index) => <View key={lesson.id} style={[styles.nodeRow, index % 2 ? styles.right : styles.left]}>
        <View style={styles.connector} />
        <Pressable onPress={() => onSelectLesson(lesson)} style={({ pressed }) => [styles.lessonNode, pressed && styles.pressed]} accessibilityRole="button">
          <Text style={styles.nodeNumber}>{String(index + 1).padStart(2, '0')}</Text>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          <Text style={styles.lessonSubtitle}>{lesson.subtitle}</Text>
          <Text style={styles.start}>{t('continue')}  ›</Text>
        </Pressable>
      </View>)}
    </View>
  </ScrollView>;
}

function lessonsFor(category: Category) {
  // Kept here for a compact screen API; data is the single source of lesson content.
  return require('../data/lessons').lessons.filter((lesson: Lesson) => lesson.category === category) as Lesson[];
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return <View style={styles.stat}>{icon}<Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel} numberOfLines={1}>{label}</Text></View>;
}

function CategoryTab({ title, active, onPress }: { title: string; active: boolean; onPress: () => void }) {
  return <Pressable onPress={onPress} style={[styles.tab, active && styles.activeTab]}><Text style={[styles.tabText, active && styles.activeTabText]}>{title}</Text></Pressable>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F0' }, content: { padding: 18, paddingBottom: 44 },
  stats: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 20, paddingVertical: 13, paddingHorizontal: 8, justifyContent: 'space-around', elevation: 2, shadowColor: '#392A53', shadowOpacity: 0.08, shadowRadius: 8 },
  stat: { alignItems: 'center', minWidth: 88 }, statValue: { color: '#302747', fontSize: 16, fontWeight: '800', marginTop: 3 }, statLabel: { color: '#837B8F', fontSize: 10, marginTop: 2, maxWidth: 88 },
  headline: { color: '#302747', fontSize: 26, fontWeight: '900', marginTop: 25 }, subheading: { color: '#82788E', fontSize: 13, marginTop: 4 },
  tabs: { flexDirection: 'row', backgroundColor: '#EEE8F4', borderRadius: 14, padding: 4, marginTop: 20 }, tab: { flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 11 }, activeTab: { backgroundColor: '#FFFFFF', elevation: 1 }, tabText: { color: '#766D83', fontSize: 12, fontWeight: '700' }, activeTabText: { color: '#5D43A1' },
  path: { marginTop: 22, alignItems: 'center' }, nodeRow: { width: '100%', minHeight: 140, alignItems: 'center', justifyContent: 'center' }, left: { paddingRight: 60 }, right: { paddingLeft: 60 }, connector: { position: 'absolute', top: -25, height: 55, width: 4, backgroundColor: '#E8DFF1', borderRadius: 3 },
  lessonNode: { width: '82%', backgroundColor: '#FFFFFF', borderRadius: 22, padding: 17, borderWidth: 1, borderColor: '#EEE7F1', elevation: 2, shadowColor: '#392A53', shadowOpacity: 0.07, shadowRadius: 6 }, pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] }, nodeNumber: { color: '#F07848', fontSize: 11, fontWeight: '900', letterSpacing: 1 }, lessonTitle: { color: '#302747', fontWeight: '900', fontSize: 17, marginTop: 5 }, lessonSubtitle: { color: '#837B8F', fontSize: 12, marginTop: 4 }, start: { color: '#694CB1', fontWeight: '800', fontSize: 12, marginTop: 10 }
});
