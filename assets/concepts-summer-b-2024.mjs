import {extend} from './review-2024.mjs?v=review24';
// The regular questionnaire has its own anchors and data in both reading modes.
import {summerB24Basics} from './concepts-summer-b-2024-basics.mjs?v=review24';
import {summerB24Networks} from './concepts-summer-b-2024-networks.mjs?v=review24';
import {summerB24FaultsLighting} from './concepts-summer-b-2024-faults-lighting.mjs?v=review24';

export const summerB24=new Map([
  ...summerB24Basics,
  ...summerB24Networks,
  ...summerB24FaultsLighting,
]);

extend(summerB24,'summer-b');
