// Keep the reform questionnaire separate; both reading modes share these views.
import {summerAReform24Basics} from './concepts-summer-a-reform-2024-basics.mjs?v=reform24a';
import {summerAReform24Networks} from './concepts-summer-a-reform-2024-networks.mjs?v=reform24a2';
import {summerAReform24FaultsLighting} from './concepts-summer-a-reform-2024-faults-lighting.mjs?v=reform24a';

export const summerAReform24=new Map([
  ...summerAReform24Basics,
  ...summerAReform24Networks,
  ...summerAReform24FaultsLighting,
]);
