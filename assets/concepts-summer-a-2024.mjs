import {extend} from './review-2024.mjs?v=review24';
// One shared set of teaching views for the interactive exam and reading pages.
import { summerA24Basics } from './concepts-summer-a-2024-basics.mjs?v=summer24a';
import { summerA24Networks } from './concepts-summer-a-2024-networks.mjs?v=summer24a';
import { summerA24FaultsLighting } from './concepts-summer-a-2024-faults-lighting.mjs?v=summer24a';

export const summerA24 = new Map([
  ...summerA24Basics,
  ...summerA24Networks,
  ...summerA24FaultsLighting,
]);

extend(summerA24,'summer-a');
