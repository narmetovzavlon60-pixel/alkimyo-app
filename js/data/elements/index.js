import { alkaliMetals } from './alkali.js';
import { alkalineEarthMetals } from './alkaline_earth.js';
import { transitionMetals } from './transition.js';
import { postTransitionMetals } from './post_transition.js';
import { metalloids } from './metalloids.js';
import { reactiveNonmetals } from './nonmetals.js';
import { nobleGases } from './noble_gases.js';
import { lanthanides } from './lanthanides.js';
import { actinides } from './actinides.js';

export const allElements = [
  ...alkaliMetals,
  ...alkalineEarthMetals,
  ...transitionMetals,
  ...postTransitionMetals,
  ...metalloids,
  ...reactiveNonmetals,
  ...nobleGases,
  ...lanthanides,
  ...actinides
].sort((a, b) => a.number - b.number);

export const elementsData = allElements;
