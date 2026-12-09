// The regular questionnaire has its own anchors and data in both reading modes.
import {summerB24Basics} from './concepts-summer-b-2024-basics.mjs?v=summer24b';
import {summerB24Networks} from './concepts-summer-b-2024-networks.mjs?v=summer24b';
import {summerB24FaultsLighting} from './concepts-summer-b-2024-faults-lighting.mjs?v=summer24b';

export const summerB24=new Map([
  ...summerB24Basics,
  ...summerB24Networks,
  ...summerB24FaultsLighting,
]);
