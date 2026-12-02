export interface Project {
  name: string;
  year: number;
  url: string;
  description: string;
  photo?: string | null;
  tech: string;
}

export interface MusicLinks {
  musescore?: string | null;
  download?: string | null;
}

export interface MusicPiece {
  name: string;
  album: string;
  year: number;
  url: string;
  description: string;
  photo?: string | null;
  links: MusicLinks;
}

export type CardType = "project" | "music";
export type CardColor = "black" | "white";
