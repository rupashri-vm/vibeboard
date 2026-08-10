const moodMap = {
  happy:      { colors: ['#FFD166', '#06D6A0', '#118AB2'], keywords: 'sunshine flowers colorful' },
  sad:        { colors: ['#2D3561', '#A3BCF9', '#C4C4C4'], keywords: 'rain gray melancholy' },
  energetic:  { colors: ['#FF4D00', '#FFBE0B', '#FB5607'], keywords: 'neon city lights electric' },
  chill:      { colors: ['#3fbb6a', '#D8F3DC', '#73b892'], keywords: 'nature' },
  dark:       { colors: ['#1A1A2E', '#16213E', '#533483'], keywords: 'dark night shadow' },
  romantic:   { colors: ['#FFAFCC', '#CDB4DB', '#FFC8DD'], keywords: 'roses pink dreamy soft' },
  nostalgic:  { colors: ['#C9ADA7', '#F2E9E4', '#9A8C98'], keywords: 'vintage retro film' },
  dreamy:     { colors: ['#E0C3FC', '#8EC5FC', '#C3E4FC'], keywords: 'clouds pastel sky' },
  angry:      { colors: ['#D00000', '#370617', '#6A040F'], keywords: 'storm thunder dark' },
  hopeful:    { colors: ['#CAF0F8', '#90E0EF', '#FFD60A'], keywords: 'sunrise golden dawn' },
  mysterious: { colors: ['#240046', '#5A189A', '#7B2FBE'], keywords: 'fog forest mystery' },
  summer:     { colors: ['#F9C74F', '#F8961E', '#43AA8B'], keywords: 'beach ocean tropical' },
  cozy:       { colors: ['#DDA15E', '#BC6C25', '#FEFAE0'], keywords: 'autumn coffee warm' },
  epic:       { colors: ['#003049', '#D62828', '#F77F00'], keywords: 'mountains dramatic landscape' },
  melancholy: { colors: ['#457B9D', '#1D3557', '#A8DADC'], keywords: 'empty street rainy window' },
};

const tagToMood = {
  // happy
  'happy': 'happy', 'feel good': 'happy', 'fun': 'happy', 'joy': 'happy',
  // energetic
  'party': 'energetic', 'upbeat': 'energetic', 'aggressive': 'energetic',
  'workout': 'energetic', 'dance': 'energetic', 'hype': 'energetic',
  // sad
  'sad': 'sad', 'heartbreak': 'sad', 'emotional': 'sad', 'depressing': 'sad',
  // chill — added way more tags
  'chill': 'chill', 'lo-fi': 'chill', 'ambient': 'chill', 'relax': 'chill',
  'sleep': 'chill', 'peaceful': 'chill', 'soft': 'chill', 'mellow': 'chill',
  'chillout': 'chill', 'downtempo': 'chill', 'smooth': 'chill', 'calm': 'chill',
  'laid back': 'chill', 'easy listening': 'chill', 'background music': 'chill',
  // dark
  'dark': 'dark', 'gothic': 'dark', 'haunting': 'dark', 'eerie': 'dark', 'metal': 'dark',
  // romantic
  'romantic': 'romantic', 'love': 'romantic', 'beautiful': 'romantic', 'wedding': 'romantic',
  // nostalgic
  'nostalgic': 'nostalgic', 'retro': 'nostalgic', 'classic': 'nostalgic',
  'oldies': 'nostalgic', '80s': 'nostalgic', '90s': 'nostalgic', '70s': 'nostalgic',
  // dreamy
  'dreamy': 'dreamy', 'ethereal': 'dreamy', 'indie': 'dreamy',
  'shoegaze': 'dreamy', 'psychedelic': 'dreamy',
  // angry
  'angry': 'angry', 'rage': 'angry', 'hardcore': 'angry', 'punk': 'angry',
  // hopeful
  'hopeful': 'hopeful', 'uplifting': 'hopeful', 'inspirational': 'hopeful',
  // mysterious
  'mysterious': 'mysterious', 'cinematic': 'mysterious', 'jazz': 'mysterious',
  // summer
  'summer': 'summer', 'tropical': 'summer', 'beach': 'summer', 'pop': 'summer',
  // cozy
  'cozy': 'cozy', 'folk': 'cozy', 'acoustic': 'cozy', 'singer-songwriter': 'cozy',
  // epic
  'epic': 'epic', 'orchestral': 'epic', 'soundtrack': 'epic', 'powerful': 'epic',
  // melancholy
  'melancholic': 'melancholy', 'longing': 'melancholy', 'bittersweet': 'melancholy',
  'alternative': 'melancholy', 'emo': 'melancholy',
};

export const getMoodFromTags = (tags) => {
  for (const tag of tags) {
    const mood = tagToMood[tag.toLowerCase()];
    if (mood) return { mood, ...moodMap[mood] };
  }
  return { mood: 'dreamy', ...moodMap['dreamy'] };
};

export const getMoodData = (mood) => {
  return moodMap[mood] || moodMap['chill'];
};