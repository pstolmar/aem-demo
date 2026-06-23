/* eslint-disable max-len */
// Pokémon Content Fragments — 210 entries (Gen 1 + 2)
// Positions are deterministic literals computed from:
//   lat = 47.4960 + Math.sin(i * 1.618 * Math.PI) * (0.004 + (i % 7) * 0.001)
//   lng = 19.0398 + Math.cos(i * 1.618 * Math.PI) * (0.006 + (i % 5) * 0.0012)
// CENTER = { lat: 47.4960, lng: 19.0398 } (Budapest Castle Hill)

const DESCRIPTIONS = [
  'Found near the northern castle walls.',
  'Spotted in the castle gardens.',
  'Resting by the Danube riverbank.',
  'Discovered in the old dungeon passages.',
  'Hiding in the castle courtyard.',
  'Emerged from the castle battlements.',
  'Seen flying over Fisherman\'s Bastion.',
  'Lurking near the Holy Trinity Square.',
];

// Rarity: id % 20 === 0 → Legendary, id % 7 === 0 → Rare, id % 3 === 0 → Uncommon, else Common
function getRarity(id) {
  if (id % 20 === 0) return 'Legendary';
  if (id % 7 === 0) return 'Rare';
  if (id % 3 === 0) return 'Uncommon';
  return 'Common';
}

// eslint-disable-next-line import/prefer-default-export
export const POKEMON_FRAGMENTS = [
  {
    id: 1, name: 'Bulbasaur', type: 'Grass', hp: 45, attack: 49, defense: 49, lat: 47.4960, lng: 19.0458, rarity: getRarity(1), description: DESCRIPTIONS[1 % 8],
  },
  {
    id: 2, name: 'Ivysaur', type: 'Grass', hp: 60, attack: 62, defense: 63, lat: 47.4913, lng: 19.0424, rarity: getRarity(2), description: DESCRIPTIONS[2 % 8],
  },
  {
    id: 3, name: 'Venusaur', type: 'Grass', hp: 80, attack: 82, defense: 83, lat: 47.4919, lng: 19.0336, rarity: getRarity(3), description: DESCRIPTIONS[3 % 8],
  },
  {
    id: 4, name: 'Charmander', type: 'Fire', hp: 39, attack: 52, defense: 43, lat: 47.4991, lng: 19.0312, rarity: getRarity(4), description: DESCRIPTIONS[4 % 8],
  },
  {
    id: 5, name: 'Charmeleon', type: 'Fire', hp: 58, attack: 64, defense: 58, lat: 47.5040, lng: 19.0407, rarity: getRarity(5), description: DESCRIPTIONS[5 % 8],
  },
  {
    id: 6, name: 'Charizard', type: 'Fire', hp: 78, attack: 84, defense: 78, lat: 47.4985, lng: 19.0456, rarity: getRarity(6), description: DESCRIPTIONS[6 % 8],
  },
  {
    id: 7, name: 'Squirtle', type: 'Water', hp: 44, attack: 48, defense: 65, lat: 47.4881, lng: 19.0442, rarity: getRarity(7), description: DESCRIPTIONS[7 % 8],
  },
  {
    id: 8, name: 'Wartortle', type: 'Water', hp: 59, attack: 63, defense: 80, lat: 47.4926, lng: 19.0354, rarity: getRarity(8), description: DESCRIPTIONS[8 % 8],
  },
  {
    id: 9, name: 'Blastoise', type: 'Water', hp: 79, attack: 83, defense: 100, lat: 47.4969, lng: 19.0303, rarity: getRarity(9), description: DESCRIPTIONS[9 % 8],
  },
  {
    id: 10, name: 'Caterpie', type: 'Bug', hp: 45, attack: 30, defense: 35, lat: 47.5019, lng: 19.0377, rarity: getRarity(10), description: DESCRIPTIONS[10 % 8],
  },
  {
    id: 11, name: 'Metapod', type: 'Bug', hp: 50, attack: 20, defense: 55, lat: 47.4998, lng: 19.0449, rarity: getRarity(11), description: DESCRIPTIONS[11 % 8],
  },
  {
    id: 12, name: 'Butterfree', type: 'Bug', hp: 60, attack: 45, defense: 50, lat: 47.4913, lng: 19.0456, rarity: getRarity(12), description: DESCRIPTIONS[12 % 8],
  },
  {
    id: 13, name: 'Weedle', type: 'Bug', hp: 35, attack: 35, defense: 30, lat: 47.4873, lng: 19.0376, rarity: getRarity(13), description: DESCRIPTIONS[13 % 8],
  },
  {
    id: 14, name: 'Kakuna', type: 'Bug', hp: 45, attack: 25, defense: 50, lat: 47.4949, lng: 19.0303, rarity: getRarity(14), description: DESCRIPTIONS[14 % 8],
  },
  {
    id: 15, name: 'Beedrill', type: 'Bug', hp: 65, attack: 90, defense: 40, lat: 47.4996, lng: 19.0348, rarity: getRarity(15), description: DESCRIPTIONS[15 % 8],
  },
  {
    id: 16, name: 'Pidgey', type: 'Flying', hp: 40, attack: 45, defense: 40, lat: 47.4998, lng: 19.0438, rarity: getRarity(16), description: DESCRIPTIONS[16 % 8],
  },
  {
    id: 17, name: 'Pidgeotto', type: 'Flying', hp: 63, attack: 60, defense: 55, lat: 47.4939, lng: 19.0466, rarity: getRarity(17), description: DESCRIPTIONS[17 % 8],
  },
  {
    id: 18, name: 'Pidgeot', type: 'Flying', hp: 83, attack: 80, defense: 75, lat: 47.4890, lng: 19.0400, rarity: getRarity(18), description: DESCRIPTIONS[18 % 8],
  },
  {
    id: 19, name: 'Rattata', type: 'Normal', hp: 30, attack: 56, defense: 35, lat: 47.4930, lng: 19.0309, rarity: getRarity(19), description: DESCRIPTIONS[19 % 8],
  },
  {
    id: 20, name: 'Raticate', type: 'Normal', hp: 55, attack: 81, defense: 60, lat: 47.5025, lng: 19.0324, rarity: getRarity(20), description: DESCRIPTIONS[20 % 8],
  },
  {
    id: 21, name: 'Spearow', type: 'Flying', hp: 40, attack: 60, defense: 30, lat: 47.5050, lng: 19.0424, rarity: getRarity(21), description: DESCRIPTIONS[21 % 8],
  },
  {
    id: 22, name: 'Fearow', type: 'Flying', hp: 65, attack: 90, defense: 65, lat: 47.4957, lng: 19.0470, rarity: getRarity(22), description: DESCRIPTIONS[22 % 8],
  },
  {
    id: 23, name: 'Ekans', type: 'Poison', hp: 35, attack: 60, defense: 44, lat: 47.4912, lng: 19.0423, rarity: getRarity(23), description: DESCRIPTIONS[23 % 8],
  },
  {
    id: 24, name: 'Arbok', type: 'Poison', hp: 60, attack: 95, defense: 69, lat: 47.4923, lng: 19.0323, rarity: getRarity(24), description: DESCRIPTIONS[24 % 8],
  },
  {
    id: 25, name: 'Pikachu', type: 'Electric', hp: 35, attack: 55, defense: 40, lat: 47.4995, lng: 19.0305, rarity: getRarity(25), description: DESCRIPTIONS[25 % 8],
  },
  {
    id: 26, name: 'Raichu', type: 'Electric', hp: 60, attack: 90, defense: 55, lat: 47.5039, lng: 19.0407, rarity: getRarity(26), description: DESCRIPTIONS[26 % 8],
  },
  {
    id: 27, name: 'Sandshrew', type: 'Ground', hp: 50, attack: 75, defense: 85, lat: 47.4979, lng: 19.0468, rarity: getRarity(27), description: DESCRIPTIONS[27 % 8],
  },
  {
    id: 28, name: 'Sandslash', type: 'Ground', hp: 75, attack: 100, defense: 110, lat: 47.4877, lng: 19.0444, rarity: getRarity(28), description: DESCRIPTIONS[28 % 8],
  },
  {
    id: 29, name: 'Nidoran', type: 'Poison', hp: 55, attack: 47, defense: 52, lat: 47.4927, lng: 19.0343, rarity: getRarity(29), description: DESCRIPTIONS[29 % 8],
  },
  {
    id: 30, name: 'Nidorina', type: 'Poison', hp: 70, attack: 62, defense: 67, lat: 47.4972, lng: 19.0293, rarity: getRarity(30), description: DESCRIPTIONS[30 % 8],
  },
  {
    id: 31, name: 'Nidoqueen', type: 'Poison', hp: 90, attack: 92, defense: 87, lat: 47.5020, lng: 19.0390, rarity: getRarity(31), description: DESCRIPTIONS[31 % 8],
  },
  {
    id: 32, name: 'Nidoran', type: 'Poison', hp: 46, attack: 57, defense: 40, lat: 47.4993, lng: 19.0461, rarity: getRarity(32), description: DESCRIPTIONS[32 % 8],
  },
  {
    id: 33, name: 'Nidorino', type: 'Poison', hp: 61, attack: 72, defense: 57, lat: 47.4908, lng: 19.0462, rarity: getRarity(33), description: DESCRIPTIONS[33 % 8],
  },
  {
    id: 34, name: 'Nidoking', type: 'Poison', hp: 81, attack: 102, defense: 77, lat: 47.4875, lng: 19.0367, rarity: getRarity(34), description: DESCRIPTIONS[34 % 8],
  },
  {
    id: 35, name: 'Clefairy', type: 'Normal', hp: 70, attack: 45, defense: 48, lat: 47.4956, lng: 19.0290, rarity: getRarity(35), description: DESCRIPTIONS[35 % 8],
  },
  {
    id: 36, name: 'Clefable', type: 'Normal', hp: 95, attack: 70, defense: 73, lat: 47.4997, lng: 19.0374, rarity: getRarity(36), description: DESCRIPTIONS[36 % 8],
  },
  {
    id: 37, name: 'Vulpix', type: 'Fire', hp: 38, attack: 41, defense: 40, lat: 47.4995, lng: 19.0449, rarity: getRarity(37), description: DESCRIPTIONS[37 % 8],
  },
  {
    id: 38, name: 'Ninetales', type: 'Fire', hp: 73, attack: 76, defense: 75, lat: 47.4935, lng: 19.0475, rarity: getRarity(38), description: DESCRIPTIONS[38 % 8],
  },
  {
    id: 39, name: 'Jigglypuff', type: 'Normal', hp: 115, attack: 45, defense: 20, lat: 47.4890, lng: 19.0393, rarity: getRarity(39), description: DESCRIPTIONS[39 % 8],
  },
  {
    id: 40, name: 'Wigglytuff', type: 'Normal', hp: 140, attack: 70, defense: 45, lat: 47.4935, lng: 19.0295, rarity: getRarity(40), description: DESCRIPTIONS[40 % 8],
  },
  {
    id: 41, name: 'Zubat', type: 'Flying', hp: 40, attack: 45, defense: 35, lat: 47.5029, lng: 19.0360, rarity: getRarity(41), description: DESCRIPTIONS[41 % 8],
  },
  {
    id: 42, name: 'Golbat', type: 'Flying', hp: 75, attack: 80, defense: 70, lat: 47.5047, lng: 19.0433, rarity: getRarity(42), description: DESCRIPTIONS[42 % 8],
  },
  {
    id: 43, name: 'Oddish', type: 'Grass', hp: 45, attack: 50, defense: 55, lat: 47.4954, lng: 19.0481, rarity: getRarity(43), description: DESCRIPTIONS[43 % 8],
  },
  {
    id: 44, name: 'Gloom', type: 'Grass', hp: 60, attack: 65, defense: 70, lat: 47.4911, lng: 19.0420, rarity: getRarity(44), description: DESCRIPTIONS[44 % 8],
  },
  {
    id: 45, name: 'Vileplume', type: 'Grass', hp: 75, attack: 80, defense: 85, lat: 47.4926, lng: 19.0309, rarity: getRarity(45), description: DESCRIPTIONS[45 % 8],
  },
  {
    id: 46, name: 'Paras', type: 'Bug', hp: 35, attack: 70, defense: 55, lat: 47.4999, lng: 19.0348, rarity: getRarity(46), description: DESCRIPTIONS[46 % 8],
  },
  {
    id: 47, name: 'Parasect', type: 'Bug', hp: 60, attack: 95, defense: 80, lat: 47.5038, lng: 19.0414, rarity: getRarity(47), description: DESCRIPTIONS[47 % 8],
  },
  {
    id: 48, name: 'Venonat', type: 'Bug', hp: 60, attack: 55, defense: 50, lat: 47.4973, lng: 19.0481, rarity: getRarity(48), description: DESCRIPTIONS[48 % 8],
  },
  {
    id: 49, name: 'Venomoth', type: 'Bug', hp: 70, attack: 65, defense: 60, lat: 47.4873, lng: 19.0445, rarity: getRarity(49), description: DESCRIPTIONS[49 % 8],
  },
  {
    id: 50, name: 'Diglett', type: 'Ground', hp: 10, attack: 55, defense: 25, lat: 47.4929, lng: 19.0330, rarity: getRarity(50), description: DESCRIPTIONS[50 % 8],
  },
  {
    id: 51, name: 'Dugtrio', type: 'Ground', hp: 35, attack: 100, defense: 50, lat: 47.4975, lng: 19.0341, rarity: getRarity(51), description: DESCRIPTIONS[51 % 8],
  },
  {
    id: 52, name: 'Meowth', type: 'Normal', hp: 40, attack: 45, defense: 35, lat: 47.5020, lng: 19.0394, rarity: getRarity(52), description: DESCRIPTIONS[52 % 8],
  },
  {
    id: 53, name: 'Persian', type: 'Normal', hp: 65, attack: 70, defense: 60, lat: 47.4989, lng: 19.0474, rarity: getRarity(53), description: DESCRIPTIONS[53 % 8],
  },
  {
    id: 54, name: 'Psyduck', type: 'Water', hp: 50, attack: 52, defense: 48, lat: 47.4904, lng: 19.0467, rarity: getRarity(54), description: DESCRIPTIONS[54 % 8],
  },
  {
    id: 55, name: 'Golduck', type: 'Water', hp: 80, attack: 82, defense: 78, lat: 47.4877, lng: 19.0356, rarity: getRarity(55), description: DESCRIPTIONS[55 % 8],
  },
  {
    id: 56, name: 'Mankey', type: 'Fighting', hp: 40, attack: 80, defense: 35, lat: 47.4963, lng: 19.0338, rarity: getRarity(56), description: DESCRIPTIONS[56 % 8],
  },
  {
    id: 57, name: 'Primeape', type: 'Fighting', hp: 65, attack: 105, defense: 60, lat: 47.4998, lng: 19.0374, rarity: getRarity(57), description: DESCRIPTIONS[57 % 8],
  },
  {
    id: 58, name: 'Growlithe', type: 'Fire', hp: 55, attack: 70, defense: 45, lat: 47.4993, lng: 19.0462, rarity: getRarity(58), description: DESCRIPTIONS[58 % 8],
  },
  {
    id: 59, name: 'Arcanine', type: 'Fire', hp: 90, attack: 110, defense: 80, lat: 47.4932, lng: 19.0483, rarity: getRarity(59), description: DESCRIPTIONS[59 % 8],
  },
  {
    id: 60, name: 'Poliwag', type: 'Water', hp: 40, attack: 50, defense: 40, lat: 47.4890, lng: 19.0385, rarity: getRarity(60), description: DESCRIPTIONS[60 % 8],
  },
  {
    id: 61, name: 'Poliwhirl', type: 'Water', hp: 65, attack: 65, defense: 65, lat: 47.4940, lng: 19.0340, rarity: getRarity(61), description: DESCRIPTIONS[61 % 8],
  },
  {
    id: 62, name: 'Poliwrath', type: 'Water', hp: 90, attack: 95, defense: 95, lat: 47.5033, lng: 19.0356, rarity: getRarity(62), description: DESCRIPTIONS[62 % 8],
  },
  {
    id: 63, name: 'Abra', type: 'Psychic', hp: 25, attack: 20, defense: 15, lat: 47.5044, lng: 19.0444, rarity: getRarity(63), description: DESCRIPTIONS[63 % 8],
  },
  {
    id: 64, name: 'Kadabra', type: 'Psychic', hp: 40, attack: 35, defense: 30, lat: 47.4952, lng: 19.0492, rarity: getRarity(64), description: DESCRIPTIONS[64 % 8],
  },
  {
    id: 65, name: 'Alakazam', type: 'Psychic', hp: 55, attack: 50, defense: 45, lat: 47.4911, lng: 19.0416, rarity: getRarity(65), description: DESCRIPTIONS[65 % 8],
  },
  {
    id: 66, name: 'Machop', type: 'Fighting', hp: 70, attack: 80, defense: 50, lat: 47.4929, lng: 19.0346, rarity: getRarity(66), description: DESCRIPTIONS[66 % 8],
  },
  {
    id: 67, name: 'Machoke', type: 'Fighting', hp: 80, attack: 100, defense: 70, lat: 47.5003, lng: 19.0341, rarity: getRarity(67), description: DESCRIPTIONS[67 % 8],
  },
  {
    id: 68, name: 'Machamp', type: 'Fighting', hp: 90, attack: 130, defense: 80, lat: 47.5037, lng: 19.0422, rarity: getRarity(68), description: DESCRIPTIONS[68 % 8],
  },
  {
    id: 69, name: 'Bellsprout', type: 'Grass', hp: 50, attack: 75, defense: 35, lat: 47.4967, lng: 19.0494, rarity: getRarity(69), description: DESCRIPTIONS[69 % 8],
  },
  {
    id: 70, name: 'Weepinbell', type: 'Grass', hp: 65, attack: 90, defense: 50, lat: 47.4870, lng: 19.0445, rarity: getRarity(70), description: DESCRIPTIONS[70 % 8],
  },
  {
    id: 71, name: 'Victreebel', type: 'Grass', hp: 80, attack: 105, defense: 65, lat: 47.4931, lng: 19.0357, rarity: getRarity(71), description: DESCRIPTIONS[71 % 8],
  },
  {
    id: 72, name: 'Tentacool', type: 'Water', hp: 40, attack: 40, defense: 35, lat: 47.4979, lng: 19.0331, rarity: getRarity(72), description: DESCRIPTIONS[72 % 8],
  },
  {
    id: 73, name: 'Tentacruel', type: 'Water', hp: 80, attack: 70, defense: 65, lat: 47.5020, lng: 19.0399, rarity: getRarity(73), description: DESCRIPTIONS[73 % 8],
  },
  {
    id: 74, name: 'Geodude', type: 'Rock', hp: 40, attack: 80, defense: 100, lat: 47.4985, lng: 19.0488, rarity: getRarity(74), description: DESCRIPTIONS[74 % 8],
  },
  {
    id: 75, name: 'Graveler', type: 'Rock', hp: 55, attack: 95, defense: 115, lat: 47.4900, lng: 19.0470, rarity: getRarity(75), description: DESCRIPTIONS[75 % 8],
  },
  {
    id: 76, name: 'Golem', type: 'Rock', hp: 80, attack: 120, defense: 130, lat: 47.4880, lng: 19.0371, rarity: getRarity(76), description: DESCRIPTIONS[76 % 8],
  },
  {
    id: 77, name: 'Ponyta', type: 'Fire', hp: 50, attack: 85, defense: 55, lat: 47.4970, lng: 19.0326, rarity: getRarity(77), description: DESCRIPTIONS[77 % 8],
  },
  {
    id: 78, name: 'Rapidash', type: 'Fire', hp: 65, attack: 100, defense: 70, lat: 47.4999, lng: 19.0376, rarity: getRarity(78), description: DESCRIPTIONS[78 % 8],
  },
  {
    id: 79, name: 'Slowpoke', type: 'Water', hp: 90, attack: 65, defense: 65, lat: 47.4990, lng: 19.0475, rarity: getRarity(79), description: DESCRIPTIONS[79 % 8],
  },
  {
    id: 80, name: 'Slowbro', type: 'Water', hp: 95, attack: 75, defense: 110, lat: 47.4928, lng: 19.0490, rarity: getRarity(80), description: DESCRIPTIONS[80 % 8],
  },
  {
    id: 81, name: 'Magnemite', type: 'Electric', hp: 25, attack: 35, defense: 70, lat: 47.4891, lng: 19.0387, rarity: getRarity(81), description: DESCRIPTIONS[81 % 8],
  },
  {
    id: 82, name: 'Magneton', type: 'Electric', hp: 50, attack: 60, defense: 95, lat: 47.4946, lng: 19.0327, rarity: getRarity(82), description: DESCRIPTIONS[82 % 8],
  },
  {
    id: 83, name: 'Farfetchd', type: 'Flying', hp: 52, attack: 65, defense: 55, lat: 47.5037, lng: 19.0354, rarity: getRarity(83), description: DESCRIPTIONS[83 % 8],
  },
  {
    id: 84, name: 'Doduo', type: 'Flying', hp: 35, attack: 85, defense: 45, lat: 47.5040, lng: 19.0456, rarity: getRarity(84), description: DESCRIPTIONS[84 % 8],
  },
  {
    id: 85, name: 'Dodrio', type: 'Flying', hp: 60, attack: 110, defense: 70, lat: 47.4949, lng: 19.0502, rarity: getRarity(85), description: DESCRIPTIONS[85 % 8],
  },
  {
    id: 86, name: 'Seel', type: 'Water', hp: 65, attack: 45, defense: 55, lat: 47.4910, lng: 19.0404, rarity: getRarity(86), description: DESCRIPTIONS[86 % 8],
  },
  {
    id: 87, name: 'Dewgong', type: 'Water', hp: 90, attack: 70, defense: 80, lat: 47.4933, lng: 19.0334, rarity: getRarity(87), description: DESCRIPTIONS[87 % 8],
  },
  {
    id: 88, name: 'Grimer', type: 'Poison', hp: 80, attack: 80, defense: 50, lat: 47.5007, lng: 19.0336, rarity: getRarity(88), description: DESCRIPTIONS[88 % 8],
  },
  {
    id: 89, name: 'Muk', type: 'Poison', hp: 105, attack: 105, defense: 75, lat: 47.5035, lng: 19.0432, rarity: getRarity(89), description: DESCRIPTIONS[89 % 8],
  },
  {
    id: 90, name: 'Shellder', type: 'Water', hp: 30, attack: 65, defense: 100, lat: 47.4961, lng: 19.0506, rarity: getRarity(90), description: DESCRIPTIONS[90 % 8],
  },
  {
    id: 91, name: 'Cloyster', type: 'Water', hp: 50, attack: 95, defense: 180, lat: 47.4867, lng: 19.0420, rarity: getRarity(91), description: DESCRIPTIONS[91 % 8],
  },
  {
    id: 92, name: 'Gastly', type: 'Ghost', hp: 30, attack: 35, defense: 30, lat: 47.4933, lng: 19.0345, rarity: getRarity(92), description: DESCRIPTIONS[92 % 8],
  },
  {
    id: 93, name: 'Haunter', type: 'Ghost', hp: 45, attack: 50, defense: 45, lat: 47.4982, lng: 19.0322, rarity: getRarity(93), description: DESCRIPTIONS[93 % 8],
  },
  {
    id: 94, name: 'Gengar', type: 'Ghost', hp: 60, attack: 65, defense: 60, lat: 47.5020, lng: 19.0406, rarity: getRarity(94), description: DESCRIPTIONS[94 % 8],
  },
  {
    id: 95, name: 'Onix', type: 'Rock', hp: 35, attack: 45, defense: 160, lat: 47.4980, lng: 19.0502, rarity: getRarity(95), description: DESCRIPTIONS[95 % 8],
  },
  {
    id: 96, name: 'Drowzee', type: 'Psychic', hp: 60, attack: 48, defense: 45, lat: 47.4897, lng: 19.0435, rarity: getRarity(96), description: DESCRIPTIONS[96 % 8],
  },
  {
    id: 97, name: 'Hypno', type: 'Psychic', hp: 85, attack: 73, defense: 70, lat: 47.4883, lng: 19.0361, rarity: getRarity(97), description: DESCRIPTIONS[97 % 8],
  },
  {
    id: 98, name: 'Krabby', type: 'Water', hp: 30, attack: 105, defense: 90, lat: 47.4977, lng: 19.0315, rarity: getRarity(98), description: DESCRIPTIONS[98 % 8],
  },
  {
    id: 99, name: 'Kingler', type: 'Water', hp: 55, attack: 130, defense: 115, lat: 47.4999, lng: 19.0379, rarity: getRarity(99), description: DESCRIPTIONS[99 % 8],
  },
  {
    id: 100, name: 'Voltorb', type: 'Electric', hp: 40, attack: 30, defense: 50, lat: 47.4987, lng: 19.0489, rarity: getRarity(100), description: DESCRIPTIONS[100 % 8],
  },
  {
    id: 101, name: 'Electrode', type: 'Electric', hp: 60, attack: 50, defense: 70, lat: 47.4925, lng: 19.0447, rarity: getRarity(101), description: DESCRIPTIONS[101 % 8],
  },
  {
    id: 102, name: 'Exeggcute', type: 'Grass', hp: 60, attack: 40, defense: 80, lat: 47.4892, lng: 19.0380, rarity: getRarity(102), description: DESCRIPTIONS[102 % 8],
  },
  {
    id: 103, name: 'Exeggutor', type: 'Grass', hp: 95, attack: 95, defense: 85, lat: 47.4951, lng: 19.0315, rarity: getRarity(103), description: DESCRIPTIONS[103 % 8],
  },
  {
    id: 104, name: 'Cubone', type: 'Ground', hp: 50, attack: 50, defense: 95, lat: 47.5040, lng: 19.0353, rarity: getRarity(104), description: DESCRIPTIONS[104 % 8],
  },
  {
    id: 105, name: 'Marowak', type: 'Ground', hp: 60, attack: 80, defense: 110, lat: 47.5035, lng: 19.0469, rarity: getRarity(105), description: DESCRIPTIONS[105 % 8],
  },
  {
    id: 106, name: 'Hitmonlee', type: 'Fighting', hp: 50, attack: 120, defense: 53, lat: 47.4946, lng: 19.0454, rarity: getRarity(106), description: DESCRIPTIONS[106 % 8],
  },
  {
    id: 107, name: 'Hitmonchan', type: 'Fighting', hp: 50, attack: 105, defense: 79, lat: 47.4910, lng: 19.0400, rarity: getRarity(107), description: DESCRIPTIONS[107 % 8],
  },
  {
    id: 108, name: 'Lickitung', type: 'Normal', hp: 90, attack: 55, defense: 75, lat: 47.4937, lng: 19.0320, rarity: getRarity(108), description: DESCRIPTIONS[108 % 8],
  },
  {
    id: 109, name: 'Koffing', type: 'Poison', hp: 40, attack: 65, defense: 95, lat: 47.5010, lng: 19.0331, rarity: getRarity(109), description: DESCRIPTIONS[109 % 8],
  },
  {
    id: 110, name: 'Weezing', type: 'Poison', hp: 65, attack: 90, defense: 120, lat: 47.5033, lng: 19.0443, rarity: getRarity(110), description: DESCRIPTIONS[110 % 8],
  },
  {
    id: 111, name: 'Rhyhorn', type: 'Rock', hp: 80, attack: 85, defense: 95, lat: 47.4954, lng: 19.0458, rarity: getRarity(111), description: DESCRIPTIONS[111 % 8],
  },
  {
    id: 112, name: 'Rhydon', type: 'Rock', hp: 105, attack: 130, defense: 120, lat: 47.4865, lng: 19.0420, rarity: getRarity(112), description: DESCRIPTIONS[112 % 8],
  },
  {
    id: 113, name: 'Chansey', type: 'Normal', hp: 250, attack: 5, defense: 5, lat: 47.4935, lng: 19.0333, rarity: getRarity(113), description: DESCRIPTIONS[113 % 8],
  },
  {
    id: 114, name: 'Tangela', type: 'Grass', hp: 65, attack: 55, defense: 115, lat: 47.4985, lng: 19.0315, rarity: getRarity(114), description: DESCRIPTIONS[114 % 8],
  },
  {
    id: 115, name: 'Kangaskhan', type: 'Normal', hp: 105, attack: 95, defense: 80, lat: 47.5019, lng: 19.0414, rarity: getRarity(115), description: DESCRIPTIONS[115 % 8],
  },
  {
    id: 116, name: 'Horsea', type: 'Water', hp: 30, attack: 40, defense: 70, lat: 47.4975, lng: 19.0457, rarity: getRarity(116), description: DESCRIPTIONS[116 % 8],
  },
  {
    id: 117, name: 'Seadra', type: 'Water', hp: 55, attack: 65, defense: 95, lat: 47.4894, lng: 19.0438, rarity: getRarity(117), description: DESCRIPTIONS[117 % 8],
  },
  {
    id: 118, name: 'Goldeen', type: 'Water', hp: 45, attack: 67, defense: 60, lat: 47.4886, lng: 19.0350, rarity: getRarity(118), description: DESCRIPTIONS[118 % 8],
  },
  {
    id: 119, name: 'Seaking', type: 'Water', hp: 80, attack: 92, defense: 65, lat: 47.4984, lng: 19.0305, rarity: getRarity(119), description: DESCRIPTIONS[119 % 8],
  },
  {
    id: 120, name: 'Staryu', type: 'Water', hp: 30, attack: 45, defense: 55, lat: 47.5000, lng: 19.0384, rarity: getRarity(120), description: DESCRIPTIONS[120 % 8],
  },
  {
    id: 121, name: 'Starmie', type: 'Water', hp: 60, attack: 75, defense: 85, lat: 47.4984, lng: 19.0451, rarity: getRarity(121), description: DESCRIPTIONS[121 % 8],
  },
  {
    id: 122, name: 'MrMime', type: 'Psychic', hp: 40, attack: 45, defense: 65, lat: 47.4921, lng: 19.0453, rarity: getRarity(122), description: DESCRIPTIONS[122 % 8],
  },
  {
    id: 123, name: 'Scyther', type: 'Bug', hp: 70, attack: 110, defense: 80, lat: 47.4894, lng: 19.0371, rarity: getRarity(123), description: DESCRIPTIONS[123 % 8],
  },
  {
    id: 124, name: 'Jynx', type: 'Ice', hp: 65, attack: 50, defense: 35, lat: 47.4956, lng: 19.0302, rarity: getRarity(124), description: DESCRIPTIONS[124 % 8],
  },
  {
    id: 125, name: 'Electabuzz', type: 'Electric', hp: 65, attack: 83, defense: 57, lat: 47.5042, lng: 19.0354, rarity: getRarity(125), description: DESCRIPTIONS[125 % 8],
  },
  {
    id: 126, name: 'Magmar', type: 'Fire', hp: 65, attack: 95, defense: 57, lat: 47.5031, lng: 19.0440, rarity: getRarity(126), description: DESCRIPTIONS[126 % 8],
  },
  {
    id: 127, name: 'Pinsir', type: 'Bug', hp: 65, attack: 125, defense: 100, lat: 47.4944, lng: 19.0464, rarity: getRarity(127), description: DESCRIPTIONS[127 % 8],
  },
  {
    id: 128, name: 'Tauros', type: 'Normal', hp: 75, attack: 100, defense: 95, lat: 47.4910, lng: 19.0394, rarity: getRarity(128), description: DESCRIPTIONS[128 % 8],
  },
  {
    id: 129, name: 'Magikarp', type: 'Water', hp: 20, attack: 10, defense: 55, lat: 47.4941, lng: 19.0307, rarity: getRarity(129), description: DESCRIPTIONS[129 % 8],
  },
  {
    id: 130, name: 'Gyarados', type: 'Water', hp: 95, attack: 125, defense: 79, lat: 47.5014, lng: 19.0329, rarity: getRarity(130), description: DESCRIPTIONS[130 % 8],
  },
  {
    id: 131, name: 'Lapras', type: 'Water', hp: 130, attack: 85, defense: 80, lat: 47.5030, lng: 19.0427, rarity: getRarity(131), description: DESCRIPTIONS[131 % 8],
  },
  {
    id: 132, name: 'Ditto', type: 'Normal', hp: 48, attack: 48, defense: 48, lat: 47.4948, lng: 19.0469, rarity: getRarity(132), description: DESCRIPTIONS[132 % 8],
  },
  {
    id: 133, name: 'Eevee', type: 'Normal', hp: 55, attack: 55, defense: 50, lat: 47.4863, lng: 19.0418, rarity: getRarity(133), description: DESCRIPTIONS[133 % 8],
  },
  {
    id: 134, name: 'Vaporeon', type: 'Water', hp: 130, attack: 65, defense: 60, lat: 47.4937, lng: 19.0319, rarity: getRarity(134), description: DESCRIPTIONS[134 % 8],
  },
  {
    id: 135, name: 'Jolteon', type: 'Electric', hp: 65, attack: 65, defense: 60, lat: 47.4988, lng: 19.0308, rarity: getRarity(135), description: DESCRIPTIONS[135 % 8],
  },
  {
    id: 136, name: 'Flareon', type: 'Fire', hp: 65, attack: 130, defense: 60, lat: 47.5019, lng: 19.0411, rarity: getRarity(136), description: DESCRIPTIONS[136 % 8],
  },
  {
    id: 137, name: 'Porygon', type: 'Normal', hp: 65, attack: 60, defense: 70, lat: 47.4971, lng: 19.0469, rarity: getRarity(137), description: DESCRIPTIONS[137 % 8],
  },
  {
    id: 138, name: 'Omanyte', type: 'Rock', hp: 35, attack: 40, defense: 100, lat: 47.4891, lng: 19.0440, rarity: getRarity(138), description: DESCRIPTIONS[138 % 8],
  },
  {
    id: 139, name: 'Omastar', type: 'Rock', hp: 70, attack: 60, defense: 125, lat: 47.4890, lng: 19.0338, rarity: getRarity(139), description: DESCRIPTIONS[139 % 8],
  },
  {
    id: 140, name: 'Kabuto', type: 'Rock', hp: 30, attack: 80, defense: 90, lat: 47.4990, lng: 19.0295, rarity: getRarity(140), description: DESCRIPTIONS[140 % 8],
  },
  {
    id: 141, name: 'Kabutops', type: 'Rock', hp: 60, attack: 115, defense: 105, lat: 47.5000, lng: 19.0394, rarity: getRarity(141), description: DESCRIPTIONS[141 % 8],
  },
  {
    id: 142, name: 'Aerodactyl', type: 'Rock', hp: 80, attack: 105, defense: 65, lat: 47.4981, lng: 19.0463, rarity: getRarity(142), description: DESCRIPTIONS[142 % 8],
  },
  {
    id: 143, name: 'Snorlax', type: 'Normal', hp: 160, attack: 110, defense: 65, lat: 47.4918, lng: 19.0459, rarity: getRarity(143), description: DESCRIPTIONS[143 % 8],
  },
  {
    id: 144, name: 'Articuno', type: 'Ice', hp: 90, attack: 85, defense: 100, lat: 47.4895, lng: 19.0361, rarity: getRarity(144), description: DESCRIPTIONS[144 % 8],
  },
  {
    id: 145, name: 'Zapdos', type: 'Electric', hp: 90, attack: 90, defense: 85, lat: 47.4962, lng: 19.0290, rarity: getRarity(145), description: DESCRIPTIONS[145 % 8],
  },
  {
    id: 146, name: 'Moltres', type: 'Fire', hp: 90, attack: 100, defense: 90, lat: 47.5045, lng: 19.0378, rarity: getRarity(146), description: DESCRIPTIONS[146 % 8],
  },
  {
    id: 147, name: 'Dratini', type: 'Dragon', hp: 41, attack: 64, defense: 45, lat: 47.5026, lng: 19.0452, rarity: getRarity(147), description: DESCRIPTIONS[147 % 8],
  },
  {
    id: 148, name: 'Dragonair', type: 'Dragon', hp: 61, attack: 84, defense: 65, lat: 47.4941, lng: 19.0472, rarity: getRarity(148), description: DESCRIPTIONS[148 % 8],
  },
  {
    id: 149, name: 'Dragonite', type: 'Dragon', hp: 91, attack: 134, defense: 95, lat: 47.4910, lng: 19.0387, rarity: getRarity(149), description: DESCRIPTIONS[149 % 8],
  },
  {
    id: 150, name: 'Mewtwo', type: 'Psychic', hp: 106, attack: 110, defense: 90, lat: 47.4945, lng: 19.0294, rarity: getRarity(150), description: DESCRIPTIONS[150 % 8],
  },
  {
    id: 151, name: 'Mew', type: 'Psychic', hp: 100, attack: 100, defense: 100, lat: 47.5017, lng: 19.0363, rarity: getRarity(151), description: DESCRIPTIONS[151 % 8],
  },
  {
    id: 152, name: 'Chikorita', type: 'Grass', hp: 45, attack: 49, defense: 65, lat: 47.5027, lng: 19.0437, rarity: getRarity(152), description: DESCRIPTIONS[152 % 8],
  },
  {
    id: 153, name: 'Bayleef', type: 'Grass', hp: 60, attack: 62, defense: 80, lat: 47.4942, lng: 19.0480, rarity: getRarity(153), description: DESCRIPTIONS[153 % 8],
  },
  {
    id: 154, name: 'Meganium', type: 'Grass', hp: 80, attack: 82, defense: 100, lat: 47.4861, lng: 19.0414, rarity: getRarity(154), description: DESCRIPTIONS[154 % 8],
  },
  {
    id: 155, name: 'Cyndaquil', type: 'Fire', hp: 39, attack: 52, defense: 43, lat: 47.4939, lng: 19.0305, rarity: getRarity(155), description: DESCRIPTIONS[155 % 8],
  },
  {
    id: 156, name: 'Quilava', type: 'Fire', hp: 58, attack: 64, defense: 58, lat: 47.4991, lng: 19.0351, rarity: getRarity(156), description: DESCRIPTIONS[156 % 8],
  },
  {
    id: 157, name: 'Typhlosion', type: 'Fire', hp: 78, attack: 84, defense: 78, lat: 47.5018, lng: 19.0419, rarity: getRarity(157), description: DESCRIPTIONS[157 % 8],
  },
  {
    id: 158, name: 'Totodile', type: 'Water', hp: 50, attack: 65, defense: 64, lat: 47.4966, lng: 19.0482, rarity: getRarity(158), description: DESCRIPTIONS[158 % 8],
  },
  {
    id: 159, name: 'Croconaw', type: 'Water', hp: 65, attack: 80, defense: 80, lat: 47.4888, lng: 19.0440, rarity: getRarity(159), description: DESCRIPTIONS[159 % 8],
  },
  {
    id: 160, name: 'Feraligatr', type: 'Water', hp: 85, attack: 105, defense: 100, lat: 47.4894, lng: 19.0325, rarity: getRarity(160), description: DESCRIPTIONS[160 % 8],
  },
  {
    id: 161, name: 'Sentret', type: 'Normal', hp: 35, attack: 46, defense: 34, lat: 47.4997, lng: 19.0342, rarity: getRarity(161), description: DESCRIPTIONS[161 % 8],
  },
  {
    id: 162, name: 'Furret', type: 'Normal', hp: 85, attack: 76, defense: 64, lat: 47.5000, lng: 19.0398, rarity: getRarity(162), description: DESCRIPTIONS[162 % 8],
  },
  {
    id: 163, name: 'Hoothoot', type: 'Flying', hp: 60, attack: 30, defense: 30, lat: 47.4978, lng: 19.0476, rarity: getRarity(163), description: DESCRIPTIONS[163 % 8],
  },
  {
    id: 164, name: 'Noctowl', type: 'Flying', hp: 100, attack: 50, defense: 50, lat: 47.4915, lng: 19.0462, rarity: getRarity(164), description: DESCRIPTIONS[164 % 8],
  },
  {
    id: 165, name: 'Ledyba', type: 'Bug', hp: 40, attack: 20, defense: 30, lat: 47.4900, lng: 19.0367, rarity: getRarity(165), description: DESCRIPTIONS[165 % 8],
  },
  {
    id: 166, name: 'Ledian', type: 'Bug', hp: 55, attack: 35, defense: 50, lat: 47.4973, lng: 19.0327, rarity: getRarity(166), description: DESCRIPTIONS[166 % 8],
  },
  {
    id: 167, name: 'Spinarak', type: 'Bug', hp: 40, attack: 60, defense: 40, lat: 47.5048, lng: 19.0381, rarity: getRarity(167), description: DESCRIPTIONS[167 % 8],
  },
  {
    id: 168, name: 'Ariados', type: 'Bug', hp: 70, attack: 90, defense: 70, lat: 47.5015, lng: 19.0478, rarity: getRarity(168), description: DESCRIPTIONS[168 % 8],
  },
  {
    id: 169, name: 'Crobat', type: 'Flying', hp: 85, attack: 90, defense: 80, lat: 47.4937, lng: 19.0486, rarity: getRarity(169), description: DESCRIPTIONS[169 % 8],
  },
  {
    id: 170, name: 'Chinchou', type: 'Water', hp: 75, attack: 38, defense: 38, lat: 47.4912, lng: 19.0383, rarity: getRarity(170), description: DESCRIPTIONS[170 % 8],
  },
  {
    id: 171, name: 'Lanturn', type: 'Water', hp: 125, attack: 58, defense: 58, lat: 47.4953, lng: 19.0327, rarity: getRarity(171), description: DESCRIPTIONS[171 % 8],
  },
  {
    id: 172, name: 'Pichu', type: 'Electric', hp: 20, attack: 40, defense: 15, lat: 47.5022, lng: 19.0358, rarity: getRarity(172), description: DESCRIPTIONS[172 % 8],
  },
  {
    id: 173, name: 'Cleffa', type: 'Normal', hp: 50, attack: 25, defense: 28, lat: 47.5021, lng: 19.0461, rarity: getRarity(173), description: DESCRIPTIONS[173 % 8],
  },
  {
    id: 174, name: 'Igglybuff', type: 'Normal', hp: 90, attack: 30, defense: 15, lat: 47.4930, lng: 19.0500, rarity: getRarity(174), description: DESCRIPTIONS[174 % 8],
  },
  {
    id: 175, name: 'Togepi', type: 'Normal', hp: 35, attack: 20, defense: 65, lat: 47.4860, lng: 19.0400, rarity: getRarity(175), description: DESCRIPTIONS[175 % 8],
  },
  {
    id: 176, name: 'Togetic', type: 'Flying', hp: 55, attack: 40, defense: 85, lat: 47.4944, lng: 19.0332, rarity: getRarity(176), description: DESCRIPTIONS[176 % 8],
  },
  {
    id: 177, name: 'Natu', type: 'Psychic', hp: 40, attack: 50, defense: 45, lat: 47.4996, lng: 19.0339, rarity: getRarity(177), description: DESCRIPTIONS[177 % 8],
  },
  {
    id: 178, name: 'Xatu', type: 'Psychic', hp: 65, attack: 75, defense: 70, lat: 47.5015, lng: 19.0438, rarity: getRarity(178), description: DESCRIPTIONS[178 % 8],
  },
  {
    id: 179, name: 'Mareep', type: 'Electric', hp: 55, attack: 40, defense: 40, lat: 47.4956, lng: 19.0506, rarity: getRarity(179), description: DESCRIPTIONS[179 % 8],
  },
  {
    id: 180, name: 'Flaaffy', type: 'Electric', hp: 70, attack: 55, defense: 55, lat: 47.4884, lng: 19.0417, rarity: getRarity(180), description: DESCRIPTIONS[180 % 8],
  },
  {
    id: 181, name: 'Ampharos', type: 'Electric', hp: 90, attack: 75, defense: 85, lat: 47.4903, lng: 19.0342, rarity: getRarity(181), description: DESCRIPTIONS[181 % 8],
  },
  {
    id: 182, name: 'Bellossom', type: 'Grass', hp: 75, attack: 80, defense: 95, lat: 47.5009, lng: 19.0325, rarity: getRarity(182), description: DESCRIPTIONS[182 % 8],
  },
  {
    id: 183, name: 'Marill', type: 'Water', hp: 70, attack: 20, defense: 50, lat: 47.5000, lng: 19.0412, rarity: getRarity(183), description: DESCRIPTIONS[183 % 8],
  },
  {
    id: 184, name: 'Azumarill', type: 'Water', hp: 100, attack: 50, defense: 80, lat: 47.4971, lng: 19.0503, rarity: getRarity(184), description: DESCRIPTIONS[184 % 8],
  },
  {
    id: 185, name: 'Sudowoodo', type: 'Rock', hp: 70, attack: 100, defense: 115, lat: 47.4910, lng: 19.0432, rarity: getRarity(185), description: DESCRIPTIONS[185 % 8],
  },
  {
    id: 186, name: 'Politoed', type: 'Water', hp: 90, attack: 75, defense: 75, lat: 47.4902, lng: 19.0357, rarity: getRarity(186), description: DESCRIPTIONS[186 % 8],
  },
  {
    id: 187, name: 'Hoppip', type: 'Grass', hp: 35, attack: 35, defense: 40, lat: 47.4978, lng: 19.0316, rarity: getRarity(187), description: DESCRIPTIONS[187 % 8],
  },
  {
    id: 188, name: 'Skiploom', type: 'Grass', hp: 55, attack: 45, defense: 50, lat: 47.5049, lng: 19.0385, rarity: getRarity(188), description: DESCRIPTIONS[188 % 8],
  },
  {
    id: 189, name: 'Jumpluff', type: 'Grass', hp: 75, attack: 55, defense: 70, lat: 47.5009, lng: 19.0492, rarity: getRarity(189), description: DESCRIPTIONS[189 % 8],
  },
  {
    id: 190, name: 'Aipom', type: 'Normal', hp: 55, attack: 70, defense: 55, lat: 47.4969, lng: 19.0303, rarity: getRarity(190), description: DESCRIPTIONS[190 % 8],
  },
  {
    id: 191, name: 'Sunkern', type: 'Grass', hp: 30, attack: 30, defense: 30, lat: 47.5019, lng: 19.0377, rarity: getRarity(191), description: DESCRIPTIONS[191 % 8],
  },
  {
    id: 192, name: 'Sunflora', type: 'Grass', hp: 75, attack: 75, defense: 55, lat: 47.4998, lng: 19.0449, rarity: getRarity(192), description: DESCRIPTIONS[192 % 8],
  },
  {
    id: 193, name: 'Yanma', type: 'Bug', hp: 65, attack: 65, defense: 45, lat: 47.4913, lng: 19.0456, rarity: getRarity(193), description: DESCRIPTIONS[193 % 8],
  },
  {
    id: 194, name: 'Wooper', type: 'Water', hp: 55, attack: 45, defense: 45, lat: 47.4873, lng: 19.0376, rarity: getRarity(194), description: DESCRIPTIONS[194 % 8],
  },
  {
    id: 195, name: 'Quagsire', type: 'Water', hp: 95, attack: 85, defense: 85, lat: 47.4949, lng: 19.0303, rarity: getRarity(195), description: DESCRIPTIONS[195 % 8],
  },
  {
    id: 196, name: 'Espeon', type: 'Psychic', hp: 65, attack: 65, defense: 60, lat: 47.4996, lng: 19.0348, rarity: getRarity(196), description: DESCRIPTIONS[196 % 8],
  },
  {
    id: 197, name: 'Umbreon', type: 'Normal', hp: 95, attack: 65, defense: 110, lat: 47.4998, lng: 19.0438, rarity: getRarity(197), description: DESCRIPTIONS[197 % 8],
  },
  {
    id: 198, name: 'Murkrow', type: 'Flying', hp: 60, attack: 85, defense: 42, lat: 47.4939, lng: 19.0466, rarity: getRarity(198), description: DESCRIPTIONS[198 % 8],
  },
  {
    id: 199, name: 'Slowking', type: 'Water', hp: 95, attack: 75, defense: 80, lat: 47.4890, lng: 19.0400, rarity: getRarity(199), description: DESCRIPTIONS[199 % 8],
  },
  {
    id: 200, name: 'Misdreavus', type: 'Ghost', hp: 60, attack: 60, defense: 60, lat: 47.4930, lng: 19.0309, rarity: getRarity(200), description: DESCRIPTIONS[200 % 8],
  },
  {
    id: 201, name: 'Unown', type: 'Psychic', hp: 48, attack: 72, defense: 48, lat: 47.5025, lng: 19.0324, rarity: getRarity(201), description: DESCRIPTIONS[201 % 8],
  },
  {
    id: 202, name: 'Wobbuffet', type: 'Psychic', hp: 190, attack: 33, defense: 58, lat: 47.5050, lng: 19.0424, rarity: getRarity(202), description: DESCRIPTIONS[202 % 8],
  },
  {
    id: 203, name: 'Girafarig', type: 'Normal', hp: 70, attack: 80, defense: 65, lat: 47.4957, lng: 19.0470, rarity: getRarity(203), description: DESCRIPTIONS[203 % 8],
  },
  {
    id: 204, name: 'Pineco', type: 'Bug', hp: 50, attack: 65, defense: 90, lat: 47.4912, lng: 19.0423, rarity: getRarity(204), description: DESCRIPTIONS[204 % 8],
  },
  {
    id: 205, name: 'Forretress', type: 'Bug', hp: 75, attack: 90, defense: 140, lat: 47.4923, lng: 19.0323, rarity: getRarity(205), description: DESCRIPTIONS[205 % 8],
  },
  {
    id: 206, name: 'Dunsparce', type: 'Normal', hp: 100, attack: 70, defense: 70, lat: 47.4995, lng: 19.0305, rarity: getRarity(206), description: DESCRIPTIONS[206 % 8],
  },
  {
    id: 207, name: 'Gligar', type: 'Ground', hp: 65, attack: 75, defense: 105, lat: 47.5039, lng: 19.0407, rarity: getRarity(207), description: DESCRIPTIONS[207 % 8],
  },
  {
    id: 208, name: 'Steelix', type: 'Steel', hp: 75, attack: 85, defense: 200, lat: 47.4979, lng: 19.0468, rarity: getRarity(208), description: DESCRIPTIONS[208 % 8],
  },
  {
    id: 209, name: 'Snubbull', type: 'Normal', hp: 60, attack: 80, defense: 50, lat: 47.4877, lng: 19.0444, rarity: getRarity(209), description: DESCRIPTIONS[209 % 8],
  },
  {
    id: 210, name: 'Granbull', type: 'Normal', hp: 90, attack: 120, defense: 75, lat: 47.4927, lng: 19.0343, rarity: getRarity(210), description: DESCRIPTIONS[210 % 8],
  },
];
