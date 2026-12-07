import React from 'react';
import { Video, ResizeMode } from 'expo-av';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { Chunk, Lesson } from '../types';

type Props = {
  lesson: Lesson;
  onBack: () => void;
  onEarnFilmstrip: (points: number) => void;
  onLoseLife: () => void;
};

export function ExerciseScreen({ lesson, onBack, onEarnFilmstrip, onLoseLife }: Props) {
  const { t } = useTranslation();
  const [step, setStep] = React.useState(0);
  const [selection, setSelection] = React.useState<number[]>([]);
  const [feedback, setFeedback] = React.useState<'correct' | 'incorrect' | null>(null);
  const [finished, setFinished] = React.useState(false);
  const [videoError, setVideoError] = React.useState(false);
  const chunks = lesson.chunks;
  const current = chunks[step];
  const options = React.useMemo(() => makeOptions(chunks, step), [chunks, step]);

  const answer = () => {
    let correct = false;
    if (lesson.exerciseType === 'builder') {
      correct = selection.length === chunks.length && selection.every((chunkIndex, index) => chunkIndex === index);
    } else if (lesson.exerciseType === 'matching') {
      correct = selection[0] === step;
    } else {
      correct = selection[0] === step;
    }
    if (!correct) {
      setFeedback('incorrect');
      onLoseLife();
      setSelection([]);
      return;
    }
    setFeedback('correct');
    onEarnFilmstrip(10);
    if (lesson.exerciseType === 'builder' || step === chunks.length - 1) setFinished(true);
    else {
      setStep((value) => value + 1);
      setSelection([]);
      setFeedback(null);
    }
  };

  const toggleChunk = (index: number) => {
    if (lesson.exerciseType === 'builder') setSelection((selected) => selected.includes(index) ? selected.filter((item) => item !== index) : [...selected, index]);
    else setSelection([index]);
    setFeedback(null);
  };

  const reset = () => { setStep(0); setSelection([]); setFeedback(null); setFinished(false); };

  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <Pressable onPress={onBack} style={styles.back}><Text style={styles.backText}>‹  {t('back')}</Text></Pressable>
    <Text style={styles.title}>{lesson.title}</Text>
    <Text style={styles.subtitle}>{lesson.subtitle}</Text>
    {lesson.category === 'movie' && lesson.videoUrl ? <View style={styles.videoWrap}>
      <Video source={{ uri: lesson.videoUrl }} style={styles.video} useNativeControls resizeMode={ResizeMode.CONTAIN} shouldPlay={false} onError={() => setVideoError(true)} />
      {videoError && <Text style={styles.videoError}>Klipi ýükläp bolmady. Internet birikmäňizi barlaň.</Text>}
      {!!lesson.videoAttribution && <Text style={styles.attribution}>{lesson.videoAttribution}</Text>}
      <Text style={styles.watchFirst}>{t('watchFirst')}</Text>
    </View> : null}

    {finished ? <View style={styles.doneCard}>
      <Text style={styles.doneTitle}>{t('lessonDone')}</Text>
      <Text style={styles.hint}>{lesson.hint}</Text>
      <ActionButton title={t('back')} onPress={onBack} />
      <Pressable onPress={reset}><Text style={styles.tryAgain}>Täzeden geç</Text></Pressable>
    </View> : <>
      <View style={styles.progressRow}><Text style={styles.progress}>{t('lesson')} {Math.min(step + 1, chunks.length)} / {lesson.exerciseType === 'builder' ? 1 : chunks.length}</Text><Text style={styles.type}>{t(lesson.exerciseType === 'builder' ? 'build' : lesson.exerciseType === 'matching' ? 'match' : 'fill')}</Text></View>
      <Text style={styles.prompt}>{lesson.exerciseType === 'builder' ? t('sentence') : lesson.exerciseType === 'matching' ? `“${current.en}” — ${t('chooseMeaning')}` : fillPrompt(chunks, step)}</Text>
      <View style={styles.options}>
        {(lesson.exerciseType === 'builder' ? shuffledIndexes(chunks.length) : options).map((chunkIndex) => {
          const chunk: Chunk = chunks[chunkIndex];
          const selected = selection.includes(chunkIndex);
          const label = lesson.exerciseType === 'builder' ? chunk.en : lesson.exerciseType === 'matching' ? chunk.tk : chunk.en;
          return <Pressable key={`${step}-${chunkIndex}`} onPress={() => toggleChunk(chunkIndex)} style={[styles.option, selected && styles.selectedOption]}>
            <Text style={[styles.optionText, selected && styles.selectedText]}>{label}</Text>
          </Pressable>;
        })}
      </View>
      {lesson.exerciseType === 'builder' && <View style={styles.selectedLine}><Text style={styles.selectedLabel}>{t('selected')}: </Text><Text style={styles.selectedValue}>{selection.map((index) => chunks[index].en).join('  ·  ') || '—'}</Text></View>}
      <View style={styles.hintCard}><Text style={styles.hintLabel}>{t('hint')} / Düşündiriş</Text><Text style={styles.hint}>{current?.note ?? lesson.hint}</Text></View>
      {feedback && <Text style={[styles.feedback, feedback === 'correct' ? styles.good : styles.bad]}>{t(feedback)}</Text>}
      <ActionButton title={t('check')} onPress={answer} disabled={!selection.length} />
    </>}
  </ScrollView>;
}

function makeOptions(chunks: Chunk[], step: number) {
  // Matching and fill each test one target chunk, with the remaining lesson chunks as plausible distractors.
  return chunks.map((_, index) => index).filter((index) => index !== step || chunks.length === 1).sort(() => Math.random() - 0.5);
}
function shuffledIndexes(length: number) { return Array.from({ length }, (_, index) => index).sort(() => Math.random() - 0.5); }
function fillPrompt(chunks: Chunk[], step: number) {
  return chunks.map((chunk, index) => index === step ? '________' : chunk.en).join('  ');
}
function ActionButton({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean }) {
  return <Pressable disabled={disabled} onPress={onPress} style={[styles.action, disabled && styles.disabled]}><Text style={styles.actionText}>{title}</Text></Pressable>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F0' }, content: { padding: 20, paddingBottom: 40 }, back: { alignSelf: 'flex-start', paddingVertical: 7 }, backText: { color: '#684BAE', fontWeight: '800', fontSize: 15 },
  title: { color: '#302747', fontWeight: '900', fontSize: 24, marginTop: 6 }, subtitle: { color: '#837B8F', fontSize: 13, marginTop: 4, marginBottom: 16 },
  videoWrap: { backgroundColor: '#191622', borderRadius: 18, padding: 8, overflow: 'hidden', marginBottom: 15 }, video: { width: '100%', height: 205, backgroundColor: '#191622', borderRadius: 12 }, attribution: { color: '#D5CDDF', fontSize: 10, marginTop: 7 }, watchFirst: { color: '#FFFFFF', fontSize: 12, marginTop: 8 }, videoError: { color: '#FFD4C8', fontSize: 12, padding: 5 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }, progress: { color: '#8D8498', fontWeight: '700', fontSize: 12 }, type: { color: '#684BAE', fontWeight: '800', fontSize: 12 }, prompt: { color: '#302747', fontSize: 19, lineHeight: 27, fontWeight: '800', marginTop: 14, marginBottom: 13 },
  options: { gap: 9 }, option: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#E8E1ED', borderRadius: 14, padding: 14 }, selectedOption: { borderColor: '#7757BE', backgroundColor: '#F1ECFA' }, optionText: { color: '#3D344D', fontWeight: '700', fontSize: 15 }, selectedText: { color: '#5D43A1' },
  selectedLine: { flexDirection: 'row', marginTop: 13, flexWrap: 'wrap' }, selectedLabel: { color: '#837B8F', fontWeight: '800' }, selectedValue: { color: '#44365A', flex: 1 }, hintCard: { backgroundColor: '#FFF0D7', borderRadius: 15, padding: 14, marginTop: 18 }, hintLabel: { color: '#A56622', fontWeight: '900', fontSize: 12, marginBottom: 5 }, hint: { color: '#634F3A', fontSize: 13, lineHeight: 19 }, feedback: { fontWeight: '900', textAlign: 'center', marginTop: 13 }, good: { color: '#21845A' }, bad: { color: '#C34E40' },
  action: { backgroundColor: '#684BAE', borderRadius: 15, alignItems: 'center', padding: 15, marginTop: 17 }, disabled: { opacity: 0.45 }, actionText: { color: '#FFFFFF', fontWeight: '900', fontSize: 15 }, doneCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, marginTop: 20, elevation: 2 }, doneTitle: { color: '#302747', fontSize: 22, fontWeight: '900', marginBottom: 10 }, tryAgain: { color: '#684BAE', fontWeight: '800', textAlign: 'center', marginTop: 15 }
});
