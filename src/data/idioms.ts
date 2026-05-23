export interface Idiom {
  id: string;
  phrase: string;
  literalMeaning: string;
  figurativeMeaning: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
}

export const idioms: Idiom[] = [
  {
    id: '1',
    phrase: 'Barking up the wrong tree',
    literalMeaning: 'A dog is literally barking while clinging to a tree trunk',
    figurativeMeaning: 'Pursuing a mistaken or futile course of action',
    difficulty: 'easy',
    category: 'Animals'
  },
  {
    id: '2',
    phrase: 'Break a leg',
    literalMeaning: 'Actually breaking someone\'s leg with a hammer',
    figurativeMeaning: 'Good luck (theatrical phrase)',
    difficulty: 'easy',
    category: 'Actions'
  },
  {
    id: '3',
    phrase: 'Bite the bullet',
    literalMeaning: 'A person biting down on an actual bullet',
    figurativeMeaning: 'To endure a painful experience with courage',
    difficulty: 'easy',
    category: 'Actions'
  },
  {
    id: '4',
    phrase: 'Spill the beans',
    literalMeaning: 'Beans accidentally spilling from a tilted jar onto the floor',
    figurativeMeaning: 'To reveal secret information',
    difficulty: 'easy',
    category: 'Food'
  },
  {
    id: '5',
    phrase: 'Let the cat out of the bag',
    literalMeaning: 'A cat being pulled out of a shopping bag',
    figurativeMeaning: 'To accidentally reveal a secret',
    difficulty: 'easy',
    category: 'Animals'
  },
  {
    id: '6',
    phrase: 'Hit the sack',
    literalMeaning: 'Hitting a sack of potatoes with a bat',
    figurativeMeaning: 'To go to bed or sleep',
    difficulty: 'medium',
    category: 'Actions'
  },
  {
    id: '7',
    phrase: 'Cost an arm and a leg',
    literalMeaning: 'A person missing both arms and one leg, shopping for prices',
    figurativeMeaning: 'Something very expensive',
    difficulty: 'easy',
    category: 'Body Parts'
  },
  {
    id: '8',
    phrase: 'Piece of cake',
    literalMeaning: 'A single slice of cake sitting on a plate',
    figurativeMeaning: 'Something very easy to do',
    difficulty: 'easy',
    category: 'Food'
  },
  {
    id: '9',
    phrase: 'When pigs fly',
    literalMeaning: 'Actual pigs with wings flying through the sky',
    figurativeMeaning: 'Something that will never happen',
    difficulty: 'easy',
    category: 'Animals'
  },
  {
    id: '10',
    phrase: 'Elephant in the room',
    literalMeaning: 'A real elephant standing inside a tiny living room',
    figurativeMeaning: 'An obvious problem that no one wants to discuss',
    difficulty: 'easy',
    category: 'Animals'
  },
  {
    id: '11',
    phrase: 'Crying over spilled milk',
    literalMeaning: 'A person crying while milk splashes on the floor',
    figurativeMeaning: 'Wasting time worrying about something that cannot be fixed',
    difficulty: 'easy',
    category: 'Food'
  },
  {
    id: '12',
    phrase: 'Killing two birds with one stone',
    literalMeaning: 'A slingshot hitting two birds at once',
    figurativeMeaning: 'Accomplishing two goals with one action',
    difficulty: 'medium',
    category: 'Animals'
  },
  {
    id: '13',
    phrase: 'Burning the midnight oil',
    literalMeaning: 'A candle at midnight literally on fire with oil dripping',
    figurativeMeaning: 'Working late into the night',
    difficulty: 'medium',
    category: 'Objects'
  },
  {
    id: '14',
    phrase: 'Raining cats and dogs',
    literalMeaning: 'Cats and dogs falling from the sky like raindrops',
    figurativeMeaning: 'Raining very heavily',
    difficulty: 'easy',
    category: 'Animals'
  },
  {
    id: '15',
    phrase: 'Bite off more than you can chew',
    literalMeaning: 'A giant pizza slice that is way too big for someone\'s mouth',
    figurativeMeaning: 'Taking on more than you can handle',
    difficulty: 'medium',
    category: 'Food'
  },
  {
    id: '16',
    phrase: 'Beat around the bush',
    literalMeaning: 'Someone literally hitting a bush with a baseball bat',
    figurativeMeaning: 'To avoid getting to the point',
    difficulty: 'medium',
    category: 'Nature'
  },
  {
    id: '17',
    phrase: 'Barking up the wrong tree',
    literalMeaning: 'A dog is literally barking while clinging to a tree trunk',
    figurativeMeaning: 'Pursuing a mistaken or futile course of action',
    difficulty: 'easy',
    category: 'Animals'
  },
  {
    id: '18',
    phrase: 'Head over heels',
    literalMeaning: 'A person\'s head literally below their heels while somersaulting',
    figurativeMeaning: 'Deeply in love',
    difficulty: 'easy',
    category: 'Body Parts'
  },
  {
    id: '19',
    phrase: 'Under the weather',
    literalMeaning: 'A person standing under actual stormy clouds and rain',
    figurativeMeaning: 'Feeling sick or ill',
    difficulty: 'medium',
    category: 'Nature'
  },
  {
    id: '20',
    phrase: 'A penny for your thoughts',
    literalMeaning: 'Someone literally offering a penny coin to a thoughtful person',
    figurativeMeaning: 'Asking what someone is thinking about',
    difficulty: 'medium',
    category: 'Money'
  },
  {
    id: '21',
    phrase: 'Wild goose chase',
    literalMeaning: 'A person chasing actual geese across a field',
    figurativeMeaning: 'A futile search for something',
    difficulty: 'medium',
    category: 'Animals'
  },
  {
    id: '22',
    phrase: 'Steal someone\'s thunder',
    literalMeaning: 'A person physically stealing thunder from storm clouds',
    figurativeMeaning: 'Taking credit for someone else\'s idea',
    difficulty: 'hard',
    category: 'Nature'
  },
  {
    id: '23',
    phrase: 'Break the ice',
    literalMeaning: 'A person with a pickaxe literally breaking frozen ice',
    figurativeMeaning: 'To initiate conversation in a social setting',
    difficulty: 'medium',
    category: 'Nature'
  },
  {
    id: '24',
    phrase: 'The ball is in your court',
    literalMeaning: 'A basketball court with only one ball sitting on it',
    figurativeMeaning: 'It is your decision or responsibility now',
    difficulty: 'hard',
    category: 'Sports'
  },
  {
    id: '25',
    phrase: 'Bend over backwards',
    literalMeaning: 'A person physically contorting backwards like a backwards bend',
    figurativeMeaning: 'To make a great effort to help someone',
    difficulty: 'hard',
    category: 'Body Parts'
  },
  {
    id: '26',
    phrase: 'Mind your own business',
    literalMeaning: 'A person literally guarding their own little store',
    figurativeMeaning: 'Stop asking about things that don\'t concern you',
    difficulty: 'easy',
    category: 'Work'
  },
  {
    id: '27',
    phrase: 'Hit the nail on the head',
    literalMeaning: 'A hammer hitting a nail perfectly centered on the head',
    figurativeMeaning: 'To describe exactly what is causing a situation',
    difficulty: 'medium',
    category: 'Tools'
  },
  {
    id: '28',
    phrase: 'Pull someone\'s leg',
    literalMeaning: 'A person literally pulling someone\'s leg while they walk',
    figurativeMeaning: 'To jokingly deceive someone',
    difficulty: 'easy',
    category: 'Body Parts'
  },
  {
    id: '29',
    phrase: 'On thin ice',
    literalMeaning: 'A person walking precariously on very thin, cracking ice',
    figurativeMeaning: 'In a risky or precarious situation',
    difficulty: 'medium',
    category: 'Nature'
  },
  {
    id: '30',
    phrase: 'Once in a blue moon',
    literalMeaning: 'A blue-colored moon glowing in the night sky',
    figurativeMeaning: 'Very rarely',
    difficulty: 'medium',
    category: 'Nature'
  },
  {
    id: '31',
    phrase: 'It\'s raining men',
    literalMeaning: 'Men falling from the sky like raindrops',
    figurativeMeaning: 'Having a romantic opportunity with many men (song reference)',
    difficulty: 'medium',
    category: 'People'
  },
  {
    id: '32',
    phrase: 'Open a can of worms',
    literalMeaning: 'A person literally opening a can full of wiggling worms',
    figurativeMeaning: 'To complicate a situation or create trouble',
    difficulty: 'hard',
    category: 'Animals'
  },
  {
    id: '33',
    phrase: 'The best of both worlds',
    literalMeaning: 'Two completely different worlds side by side',
    figurativeMeaning: 'Having advantages of two different things',
    difficulty: 'medium',
    category: 'Fantasy'
  },
  {
    id: '34',
    phrase: 'See eye to eye',
    literalMeaning: 'Two giant eyes looking at each other at the same height',
    figurativeMeaning: 'To agree with someone',
    difficulty: 'medium',
    category: 'Body Parts'
  },
  {
    id: '35',
    phrase: 'You can\'t judge a book by its cover',
    literalMeaning: 'A person holding a book, only judging by its plain cover',
    figurativeMeaning: 'Don\'t judge by appearances alone',
    difficulty: 'medium',
    category: 'Reading'
  },
  {
    id: '36',
    phrase: 'Between a rock and a hard place',
    literalMeaning: 'A person squeezed between an actual rock and a hard wall',
    figurativeMeaning: 'Facing two difficult choices',
    difficulty: 'hard',
    category: 'Nature'
  },
  {
    id: '37',
    phrase: 'Lamp post',
    literalMeaning: 'A person holding up a regular lamp to illuminate',
    figurativeMeaning: 'Not participating or helping (from musical "Annie")',
    difficulty: 'easy',
    category: 'Actions'
  },
  {
    id: '38',
    phrase: 'Add insult to injury',
    literalMeaning: 'A person adding more injury to an already hurt person',
    figurativeMeaning: 'To make a bad situation worse',
    difficulty: 'hard',
    category: 'Actions'
  },
  {
    id: '39',
    phrase: 'Cut to the chase',
    literalMeaning: 'A person literally cutting a rope to let a chase begin',
    figurativeMeaning: 'Get to the point',
    difficulty: 'medium',
    category: 'Actions'
  },
  {
    id: '40',
    phrase: 'A bird in the hand is worth two in the bush',
    literalMeaning: 'One bird in your hand, two birds in the bush behind',
    figurativeMeaning: 'Better to have something certain than risk losing it',
    difficulty: 'hard',
    category: 'Animals'
  }
];

export const getIdiomsByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): Idiom[] => {
  return idioms.filter(idiom => idiom.difficulty === difficulty);
};

export const getRandomIdioms = (count: number, difficulty?: 'easy' | 'medium' | 'hard'): Idiom[] => {
  let pool = difficulty ? getIdiomsByDifficulty(difficulty) : idioms;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const categories = [...new Set(idioms.map(idiom => idiom.category))];