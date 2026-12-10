import {extend} from './review-2024.mjs?v=review24';
// Keep the reform questionnaire separate; both reading modes share these views.
import {summerAReform24Basics} from './concepts-summer-a-reform-2024-basics.mjs?v=review24';
import {summerAReform24Networks} from './concepts-summer-a-reform-2024-networks.mjs?v=review24';
import {summerAReform24FaultsLighting} from './concepts-summer-a-reform-2024-faults-lighting.mjs?v=review24';

export const summerAReform24=new Map([
  ...summerAReform24Basics,
  ...summerAReform24Networks,
  ...summerAReform24FaultsLighting,
]);

extend(summerAReform24,'summer-a-reform');
