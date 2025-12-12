// Pose data matching the Flutter app
export const beginnerAsanas = [
  'Trikonasana',
  'Vrikshasana',
  'Virbhadrasana',
  'Bhujangasana',
  'Sukhasana',
  'Tadasana'
];

export const intermediateAsanas = [
  'Dhanurasana',
  'Padhastasana',
  'Ustrasana',
  'Halasana',
  'Sarvangasana'
];

export const advanceAsanas = [
  'Bakasana',
  'Mayurasana',
  'Sirsasana',
];

export interface PoseData {
  name: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advance';
  image: string;
  model: string;
}

export const getPoseData = (asanaName: string): PoseData => {
  return {
    name: asanaName,
    difficulty: getDifficulty(asanaName),
    image: `assets/poses/${asanaName.toLowerCase()}.png`,
    model: "posenet_mv1_075_float_from_checkpoints.tflite"
  };
};

const getDifficulty = (asanaName: string): 'Beginner' | 'Intermediate' | 'Advance' => {
  if (beginnerAsanas.includes(asanaName)) return 'Beginner';
  if (intermediateAsanas.includes(asanaName)) return 'Intermediate';
  return 'Advance';
};