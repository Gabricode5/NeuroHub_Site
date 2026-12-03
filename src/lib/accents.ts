// Couleurs du logo, en alternance sur les cartes.
// bar : filet ou fond décoratif. text : version assombrie, ≥ 4.5:1 sur blanc.
// pastel : fond de carte, ≥ 10:1 avec l'encre.
export const accents = [
  { bar: '#00B6FF', text: '#006D99', pastel: '#C9EEFF' },
  { bar: '#FF005D', text: '#CC004A', pastel: '#FFC9B9' },
  { bar: '#7C3AED', text: '#6D28D9', pastel: '#E3D6FD' },
  { bar: '#00C9B7', text: '#00756B', pastel: '#C2F2EC' },
  { bar: '#FF8A3D', text: '#B34700', pastel: '#FFDCC4' },
  { bar: '#8DC63F', text: '#4D7A12', pastel: '#DDF0C5' }
];
export const accent = (i: number) => accents[i % accents.length];
