// lib/claude.ts
import Anthropic from '@anthropic-ai/sdk';
import type { MoodCategory, Song } from '@/types';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const VALID_MOODS: MoodCategory[] = [
  'Party', 'Sad', 'Romantic', 'Rap', 'Chill',
  'Workout', 'LateNight', 'Rock', 'Devotional', 'Regional',
];

const SYSTEM_PROMPT = `You are a world-class music mood categorization expert with deep knowledge of global music across all genres, languages, and cultures.

Your task is to categorize songs into EXACTLY one of these 10 mood categories:
- Party: High-energy dance music, EDM, club bangers, upbeat pop
- Sad: Melancholic ballads, emotional songs, heartbreak, loss
- Romantic: Love songs, tender ballads, feel-good romance
- Rap: Hip-hop, rap, trap, R&B with strong hip-hop influence
- Chill: Lo-fi, ambient, mellow indie, soft acoustic, relaxing
- Workout: Intense EDM, pump-up anthems, high BPM, motivational
- LateNight: Dark, moody, introspective, bedroom pop, atmospheric
- Rock: Rock, metal, punk, indie rock, alternative
- Devotional: Bhajans, qawwali, gospel, hymns, spiritual music
- Regional: Folk music, regional language songs, traditional music

RULES:
1. Return ONLY a valid JSON object, nothing else
2. No markdown, no backticks, no explanation
3. Keys are "Song Name - Artist" exactly as provided
4. Values are exactly one of the 10 category names above
5. Categorize based on song title, artist style, and musical context
6. For ambiguous songs, choose the most dominant mood`;

export async function categorizeSongsBatch(
  songs: Song[]
): Promise<Record<string, MoodCategory>> {
  const songList = songs
    .map((s) => `${s.name} - ${s.artist}`)
    .join('\n');

  const userPrompt = `Categorize these ${songs.length} songs:\n${songList}`;

  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const message = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userPrompt }],
      });

      const content = message.content[0];
      if (content.type !== 'text') throw new Error('Unexpected response type');

      const text = content.text.trim();
      const parsed = JSON.parse(text) as Record<string, string>;

      // Validate and clean
      const result: Record<string, MoodCategory> = {};
      for (const [key, value] of Object.entries(parsed)) {
        if (VALID_MOODS.includes(value as MoodCategory)) {
          result[key] = value as MoodCategory;
        } else {
          // Default fallback
          result[key] = 'Chill';
        }
      }

      return result;
    } catch (error) {
      attempts++;
      if (attempts >= maxAttempts) {
        // Return all as Chill on total failure
        const fallback: Record<string, MoodCategory> = {};
        songs.forEach((s) => {
          fallback[`${s.name} - ${s.artist}`] = 'Chill';
        });
        return fallback;
      }
      // Wait before retry
      await new Promise((r) => setTimeout(r, 1000 * attempts));
    }
  }

  return {};
}
