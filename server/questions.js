export const QUESTION_BANK = [
  {
    id: 'q1',
    prompt: 'When do you feel most like yourself?',
    options: [
      'Late at night when the world goes quiet',
      'Early morning with warm light and fresh coffee',
      'Lost in a deep conversation with someone I trust',
      'Outdoors under an open sky with nowhere to rush',
    ],
  },
  {
    id: 'q2',
    prompt: 'What is your ideal way to spend an unhurried Sunday?',
    options: [
      'Wandering a bookstore or cozy market together',
      'Staying curled up with music, snacks, and zero plans',
      'Driving somewhere scenic with no fixed destination',
      'Cooking something ambitious from scratch',
    ],
  },
  {
    id: 'q3',
    prompt: 'Which small gesture makes you feel most appreciated?',
    options: [
      'Remembering a tiny detail I mentioned weeks ago',
      'An unexpected handwritten note or voice message',
      'Someone quietly handling a chore I was dreading',
      'A long, unhurried hug without checking the time',
    ],
  },
  {
    id: 'q4',
    prompt: 'If we could vanish for a weekend tonight, where would you pick?',
    options: [
      'A glass-roofed cabin beneath northern stars',
      'A lantern-lit coastal town by the sea',
      'A vibrant city full of late-night street food',
      'A misty mountain hideaway with a fireplace',
    ],
  },
  {
    id: 'q5',
    prompt: 'What kind of weather secretly matches your mood best?',
    options: [
      'A dramatic thunderstorm rolling in at dusk',
      'Crisp autumn air with golden afternoon sun',
      'Soft, steady rain against the windowpane',
      'Warm twilight breeze after a long summer day',
    ],
  },
  {
    id: 'q6',
    prompt: 'When you are overwhelmed, what actually helps you reset?',
    options: [
      'Putting on headphones and taking a long walk',
      'Talking everything out until it untangles',
      'A quiet hour alone to recharge my battery',
      'Laughing over something completely silly',
    ],
  },
  {
    id: 'q7',
    prompt: 'Which movie or story vibe pulls you in every time?',
    options: [
      'A bittersweet sci-fi romance across time',
      'A clever mystery with an unforgettable twist',
      'A warm, comforting slice-of-life adventure',
      'An epic fantasy with hidden worlds',
    ],
  },
  {
    id: 'q8',
    prompt: 'What is your midnight snack weakness?',
    options: [
      'Something warm, salty, and crispy',
      'Dark chocolate or ice cream straight from the tub',
      'Leftovers eaten cold in the kitchen light',
      'A cup of tea and toast with way too much butter',
    ],
  },
  {
    id: 'q9',
    prompt: 'How do you usually show someone you care without saying it?',
    options: [
      'Sending them songs, memes, or things that reminded me of them',
      'Making sure they ate, rested, or got home safely',
      'Planning a thoughtful surprise in advance',
      'Simply sitting beside them in comfortable silence',
    ],
  },
  {
    id: 'q10',
    prompt: 'What kind of souvenir do you always gravitate toward?',
    options: [
      'Postcards, ticket stubs, or pressed flowers',
      'A local mug, candle, or ceramic piece',
      'Photos of candid moments rather than landmarks',
      'Something edible to share back home',
    ],
  },
  {
    id: 'q11',
    prompt: 'If you had an extra free hour every day, what would you use it for?',
    options: [
      'Learning a creative craft or instrument',
      'Reading more books without falling asleep',
      'Slowing down and actually resting guilt-free',
      'Exploring new places or trying new recipes',
    ],
  },
  {
    id: 'q12',
    prompt: 'What memory from a trip or hangout stays with you longest?',
    options: [
      'The unexpected detour that went slightly wrong',
      'A quiet sunset or stargazing moment',
      'Inside jokes that made us laugh until we cried',
      'A late-night meal at a tiny hidden spot',
    ],
  },
  {
    id: 'q13',
    prompt: 'Which sound feels instantly calming to you?',
    options: [
      'Ocean waves pulling back over pebbles',
      'Rain tapping softly on a car roof',
      'Lo-fi vinyl crackle in a dim room',
      'Wind moving through tall pine trees',
    ],
  },
  {
    id: 'q14',
    prompt: 'In a board game or co-op game, what is your natural role?',
    options: [
      'The strategist quietly planning three moves ahead',
      'The chaotic wildcard keeping everyone laughing',
      'The supportive teammate watching everyone’s back',
      'The explorer chasing every hidden secret',
    ],
  },
];

export function selectQuestions(count) {
  const pool = [...QUESTION_BANK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
