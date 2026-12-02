import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `MISO-PEANUT RAMEN FROM ONE PACK
Base: 1 pack chicken noodles + sachet.
Broth boost: 1 tsp miso, 1 tbsp peanut butter, 1 tsp soy, 1/2 tsp sugar, 1/2 lime, juiced.
Protein: 80 g sliced chicken thigh. Veg: 60 g bok choy, 30 g grated carrot, 2 spring onions. Egg: 1. Toppings: 1 tbsp fried shallots, 1 tsp chilli crisp, coriander.
1. Boil egg, high heat, 6.5 min; chill, peel, halve.
2. Bloom sachet in 1 tsp oil, medium heat, 20 sec. Add 550 ml water; whisk in boost; simmer 1 min.
3. Chicken in, simmer medium-low 3 min. Noodles 2 min; bok choy + carrot 1 min; off heat.
4. Noodles + broth into bowl; egg, toppings, lime squeeze on top.
Variations: 1) Tom yum: miso + peanut butter → 1 tbsp tom yum paste + 100 ml coconut milk. 2) Veggie: 80 g tofu + 4 mushrooms, no chicken; 1 tsp sesame oil to finish.
Tips: 1) Pull noodles 30 sec early — they finish in the broth springy. 2) Lime goes in off heat; boiling kills acid. 3) Eat in 5 min, lifting noodles often so they can't soak up broth and bloat.`;

const charCount = [...recipe].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
