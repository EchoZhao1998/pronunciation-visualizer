import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pronunciation Visualizer',
  description:
    'A phonological access tool — understand and reproduce English pronunciation without relying on sound.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
