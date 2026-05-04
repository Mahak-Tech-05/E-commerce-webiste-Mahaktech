import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mahak Tech | Cinematic Anime 3D',
  description: 'Immersive anime-inspired 3D technology landing experience.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
