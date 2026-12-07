export type Category = 'everyday' | 'movie';
export type ExerciseType = 'builder' | 'matching' | 'fill';

export interface Chunk {
  en: string;
  tk: string;
  note: string;
}

export interface Lesson {
  id: string;
  category: Category;
  title: string;
  subtitle: string;
  chunks: Chunk[];
  exerciseType: ExerciseType;
  hint: string;
  videoUrl?: string;
  videoAttribution?: string;
  completed?: boolean;
}
