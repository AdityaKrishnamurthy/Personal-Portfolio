export type EpigraphSourceType =
  | "book"
  | "movie"
  | "tvShow"
  | "anime"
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
      "Simplicity is prerequisite for reliability.",
    sourceType: "person",
    sourceTitle: "EWD498",
    speaker: "Edsger W. Dijkstra",
    year: 1975,
    tags: ["simplicity", "reliability"],
    addedAt: "2024-01-05",
  },
  {
    _id: "4",
    quote:
      "As long as I'm alive, there are infinite chances!",
    sourceType: "anime",
    sourceTitle: "One Piece",
    speaker: "Monkey D. Luffy",
    tags: ["perseverance", "hope"],
    addedAt: "2024-01-04",
  },
];

export default epigraphs;
