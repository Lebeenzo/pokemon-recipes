// Lista fixa de Pokémons populares para escolha de avatar de perfil.
// Sprites estáticos clássicos (pixel art), mesmo padrão de fallback usado em RecipeCard.jsx
export const AVATAR_POKEMON = [
  { id: 1, name: 'Bulbasaur' },
  { id: 4, name: 'Charmander' },
  { id: 7, name: 'Squirtle' },
  { id: 25, name: 'Pikachu' },
  { id: 39, name: 'Jigglypuff' },
  { id: 52, name: 'Meowth' },
  { id: 54, name: 'Psyduck' },
  { id: 58, name: 'Growlithe' },
  { id: 94, name: 'Gengar' },
  { id: 104, name: 'Cubone' },
  { id: 113, name: 'Chansey' },
  { id: 130, name: 'Gyarados' },
  { id: 131, name: 'Lapras' },
  { id: 133, name: 'Eevee' },
  { id: 143, name: 'Snorlax' },
  { id: 150, name: 'Mewtwo' },
];

export const getAvatarSpriteUrl = (pokemonId) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
