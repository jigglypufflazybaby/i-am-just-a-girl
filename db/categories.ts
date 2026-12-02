export const CATEGORIES = [
  "art",
  "books",
  "fashion",
  "food",
  "movies",
  "music",
  "people",
  "places",
  "hobbies",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const KINDS: Record<Category, string[]> = {
  music: ["song", "album", "artist", "genre"],
  art: ["painting", "artist", "movement"],
  books: ["book", "author", "genre"],
  movies: ["movie", "show", "actor", "genre"],
  fashion: ["designer", "brand", "style", "outfit", "era"],
  food: ["dish", "restaurant", "cuisine"],
  people: ["person"],
  places: ["place", "city", "cafe"],
  hobbies: ["hobby"],
};

// tab labels, so "movies" doesn't appear under Movies
const PLURALS: Record<string, string> = {
  movie: "films",
  book: "titles",
  dish: "dishes",
  city: "cities",
  hobby: "hobbies",
  person: "people",
};

export function kindPlural(kind: string): string {
  return PLURALS[kind] ?? `${kind}s`;
}

// example text that matches the type you picked
export const EXAMPLES: Record<string, string> = {
  song: "e.g. Cruel Summer",
  album: "e.g. Folklore",
  artist: "e.g. Nusrat Fateh Ali Khan",
  genre: "e.g. Dream pop",
  painting: "e.g. Water Lilies",
  movement: "e.g. Impressionism",
  book: "e.g. Pride and Prejudice",
  author: "e.g. Jane Austen",
  movie: "e.g. Little Women",
  show: "e.g. Bridgerton",
  actor: "e.g. Saoirse Ronan",
  designer: "e.g. Coco Chanel",
  brand: "e.g. Miu Miu",
  style: "e.g. Coquette",
  outfit: "e.g. Pleated skirt",
  era: "e.g. Victorian fashion",
  dish: "e.g. Tiramisu",
  restaurant: "e.g. a place you love",
  cuisine: "e.g. Italian cuisine",
  person: "e.g. Frida Kahlo",
  place: "e.g. Eiffel Tower",
  city: "e.g. Kyoto",
  cafe: "e.g. Café de Flore",
  hobby: "e.g. Pressing flowers",
};