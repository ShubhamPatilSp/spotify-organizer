// app/layout.tsx
import type { Metadata } from 'next';
import '../styles/globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Moodify — AI Spotify Playlist Organizer',
  description:
    'Connect Spotify, let Claude AI analyze your entire library, and get 10 perfectly curated mood playlists in under 2 minutes.',
  keywords: ['Spotify', 'playlist', 'AI', 'music', 'organize', 'mood'],
  openGraph: {
    title: 'Moodify — AI Spotify Playlist Organizer',
    description: 'Organize your entire Spotify library into mood playlists with Claude AI',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
