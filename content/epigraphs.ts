export type EpigraphSourceType =
  | "book"
  | "movie"
  | "tvShow"
  | "person"
  | "song"
  | "podcast"
  | "other";

export interface Epigraph {
  _id: string;
  quote: string;
  sourceType: EpigraphSourceType;
  sourceTitle: string;
  sourceMeta?: string;
  speaker?: string;
  year?: number;
  tags?: string[];
  addedAt: string;
}

const epigraphs: Epigraph[] = [
  {
    _id: "1",
    quote:
      "Details matter, it's worth waiting to get it right.",
    sourceType: "person",
    sourceTitle: "Apple",
    speaker: "Steve Jobs",
    tags: ["details", "quality"],
    addedAt: "2024-01-01",
  },
  {
    _id: "2",
    quote:
      "You do not rise to the level of your goals. You fall to the level of your systems.",
    sourceType: "book",
    sourceTitle: "Atomic Habits",
    speaker: "James Clear",
    year: 2018,
    tags: ["habits", "systems"],
    addedAt: "2024-01-02",
  },
  {
    _id: "3",
    quote:
      "Make something people want.",
    sourceType: "person",
    sourceTitle: "Y Combinator",
    speaker: "Paul Graham",
    tags: ["startups", "product"],
    addedAt: "2024-01-04",
  },
  {
    _id: "4",
    quote:
      "Talk is cheap. Show me the code.",
    sourceType: "person",
    sourceTitle: "Linux Kernel Mailing List",
    speaker: "Linus Torvalds",
    year: 2000,
    tags: ["code", "engineering"],
    addedAt: "2024-01-05",
  },
  {
    _id: "5",
    quote:
      "The best way to predict the future is to invent it.",
    sourceType: "person",
    sourceTitle: "PARC",
    speaker: "Alan Kay",
    year: 1971,
    tags: ["innovation", "future"],
    addedAt: "2024-01-06",
  },
  {
    _id: "6",
    quote:
      "Programs must be written for people to read, and only incidentally for machines to execute.",
    sourceType: "book",
    sourceTitle: "Structure and Interpretation of Computer Programs",
    speaker: "Harold Abelson",
    year: 1985,
    tags: ["code", "readability"],
    addedAt: "2024-01-07",
  },
  {
    _id: "7",
    quote:
      "Simplicity is a great virtue but it requires hard work to achieve it and education to appreciate it. And to make matters worse: complexity sells better.",
    sourceType: "person",
    sourceTitle: "EWD896",
    speaker: "Edsger W. Dijkstra",
    year: 1984,
    tags: ["simplicity", "engineering"],
    addedAt: "2024-01-08",
  },
  {
    _id: "8",
    quote:
      "A ship in harbor is safe, but that is not what ships are for.",
    sourceType: "person",
    sourceTitle: "Grace Hopper on Management",
    speaker: "Grace Hopper",
    tags: ["courage", "risk"],
    addedAt: "2024-01-09",
  },
  {
    _id: "9",
    quote:
      "It always seems impossible until it's done.",
    sourceType: "person",
    sourceTitle: "Long Walk to Freedom",
    speaker: "Nelson Mandela",
    tags: ["perseverance"],
    addedAt: "2024-01-10",
  },
];

export default epigraphs;
