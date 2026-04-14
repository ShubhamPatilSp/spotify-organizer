// lib/spotify.ts
import type { Song } from '@/types';

const SPOTIFY_BASE = 'https://api.spotify.com/v1';

async function spotifyFetch<T>(
  endpoint: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${SPOTIFY_BASE}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(
      `Spotify API error ${res.status}: ${error?.error?.message ?? res.statusText}`
    );
  }

  if (res.status === 204) return {} as T;
  return res.json();
}

export interface SpotifyTrackItem {
  track: {
    id: string;
    name: string;
    uri: string;
    album: {
      name: string;
      images: { url: string; width: number; height: number }[];
    };
    artists: { name: string }[];
  } | null;
}

export async function getLikedSongs(accessToken: string): Promise<Song[]> {
  const songs: Song[] = [];
  let url: string | null = `${SPOTIFY_BASE}/me/tracks?limit=50`;

  while (url) {
    const data = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }).then((r) => r.json()) as {
      items: SpotifyTrackItem[];
      next: string | null;
    };

    for (const item of data.items) {
      if (!item.track) continue;
      songs.push({
        id: item.track.id,
        name: item.track.name,
        artist: item.track.artists.map((a) => a.name).join(', '),
        album: item.track.album.name,
        image: item.track.album.images[0]?.url ?? '',
        uri: item.track.uri,
      });
    }

    url = data.next;
  }

  return songs;
}

export async function getCurrentUser(accessToken: string) {
  return spotifyFetch<{ id: string; display_name: string; images: { url: string }[] }>(
    '/me',
    accessToken
  );
}

export async function createPlaylist(
  accessToken: string,
  userId: string,
  name: string,
  description: string
): Promise<{ id: string; external_urls: { spotify: string } }> {
  return spotifyFetch(`/users/${userId}/playlists`, accessToken, {
    method: 'POST',
    body: JSON.stringify({
      name,
      description,
      public: false,
    }),
  });
}

export async function addSongsToPlaylist(
  accessToken: string,
  playlistId: string,
  uris: string[]
): Promise<void> {
  // Spotify allows max 100 tracks per request
  const chunks: string[][] = [];
  for (let i = 0; i < uris.length; i += 100) {
    chunks.push(uris.slice(i, i + 100));
  }

  for (const chunk of chunks) {
    await spotifyFetch(`/playlists/${playlistId}/tracks`, accessToken, {
      method: 'POST',
      body: JSON.stringify({ uris: chunk }),
    });
  }
}
