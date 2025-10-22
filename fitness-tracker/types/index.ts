export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  startDate: string;
  goal: string;
  status: 'active' | 'inactive';
}

export interface ProgressEntry {
  id: string;
  clientId: string;
  date: string;
  weight?: number;
  bodyFat?: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    arms?: number;
    thighs?: number;
  };
  photos?: string[];
  notes?: string;
  workoutsCompleted?: number;
  nutritionScore?: number;
}

export interface WorkoutSession {
  id: string;
  clientId: string;
  date: string;
  duration: number;
  type: string;
  exercises: Exercise[];
  notes?: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weight?: number;
}
