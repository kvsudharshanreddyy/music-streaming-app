export interface Song {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  albumId: string;
  albumTitle: string;
  duration: number; // in seconds
  url: string;
  imageUrl: string;
  genre?: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  releaseYear: number;
  imageUrl: string;
}

export interface Playlist {
  id: string;
  name: string;
  songIds: string[];
}
