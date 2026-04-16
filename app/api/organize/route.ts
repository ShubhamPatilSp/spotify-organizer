// app/api/organize/route.ts
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { categorizeSongsBatch } from '@/lib/claude';
import {
  getCurrentUser,
  createPlaylist,
  addSongsToPlaylist,
} from '@/lib/spotify';
import { MOOD_CONFIG } from '@/types';
import type { Song, MoodCategory, MoodResults } from '@/types';

const BATCH_SIZE = 20;

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { songs } = (await req.json()) as { songs: Song[] };
  if (!songs?.length) {
    return new Response('No songs provided', { status: 400 });
  }

  // Set up SSE stream
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      function send(data: object) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
        );
      }

      try {
        // Get user ID
        const user = await getCurrentUser(session.accessToken);

        // Group songs into batches
        const batches: Song[][] = [];
        for (let i = 0; i < songs.length; i += BATCH_SIZE) {
          batches.push(songs.slice(i, i + BATCH_SIZE));
        }

        send({
          type: 'progress',
          batch: 0,
          totalBatches: batches.length,
          message: `Starting to analyze ${songs.length} songs...`,
        });

        // Mood buckets
        const moodMap: Record<MoodCategory, Song[]> = {
          Party: [], Sad: [], Romantic: [], Rap: [], Chill: [],
          Workout: [], LateNight: [], Rock: [], Devotional: [], Regional: [],
        };

        const moodCounts: Record<MoodCategory, number> = {
          Party: 0, Sad: 0, Romantic: 0, Rap: 0, Chill: 0,
          Workout: 0, LateNight: 0, Rock: 0, Devotional: 0, Regional: 0,
        };

        // Process each batch
        for (let i = 0; i < batches.length; i++) {
          const batch = batches[i];
          const categorized = await categorizeSongsBatch(batch);

          // Map songs to moods
          for (const song of batch) {
            const key = `${song.name} - ${song.artist}`;
            const mood = categorized[key] ?? 'Chill';
            moodMap[mood].push(song);
            moodCounts[mood]++;

            send({
              type: 'song',
              songName: song.name,
              artist: song.artist,
              mood,
              moodCounts,
            });
          }

          const progress = Math.round(((i + 1) / batches.length) * 80);
          send({
            type: 'progress',
            batch: i + 1,
            totalBatches: batches.length,
            progress,
            moodCounts,
          });
        }

        // Create playlists for moods that have songs
        send({ type: 'progress', progress: 85, message: 'Creating playlists in Spotify...' });

        const results: MoodResults = {};
        const moodKeys = Object.keys(moodMap) as MoodCategory[];

        for (const mood of moodKeys) {
          const moodSongs = moodMap[mood];
          if (moodSongs.length === 0) continue;

          const config = MOOD_CONFIG[mood];
          const playlistName = `Moodify: ${config.label}`;
          const description = `${config.description} · Created by Moodify AI · ${moodSongs.length} songs`;

          const playlist = await createPlaylist(
            session.accessToken,
            user.id,
            playlistName,
            description
          );

          await addSongsToPlaylist(
            session.accessToken,
            playlist.id,
            moodSongs.map((s) => s.uri)
          );

          results[mood] = {
            songs: moodSongs,
            playlistId: playlist.id,
            playlistUrl: playlist.external_urls.spotify,
          };

          send({
            type: 'playlist',
            playlistName,
            mood,
            playlistUrl: playlist.external_urls.spotify,
            songCount: moodSongs.length,
          });
        }

        send({ type: 'complete', results, progress: 100 });
      } catch (error) {
        send({
          type: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
