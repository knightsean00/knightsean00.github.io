export interface Project {
  name: string;
  year: number;
  url: string;
  repo?: string;
  description: string;
  photo?: string | null;
  tech: string;
  place?: string;
  ongoing?: boolean;
}

export interface MusicLinks {
  musescore?: string | null;
  download?: string | null;
}

export interface MusicPiece {
  name: string;
  composer?: string;
  album: string;
  year: number;
  url: string;
  description: string;
  photo?: string | null;
  links: MusicLinks;
}
