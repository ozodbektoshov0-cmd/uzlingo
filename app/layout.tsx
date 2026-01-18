import { UserProvider } from '@/context/UserContext';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
const inter = Inter({ subsets: ['latin', 'cyrillic'] });
export const meta Metadata = { title: 'UzLingo — O‘zbekcha Til O‘rganish', description: 'Duolingo-ga o‘xshash, lekin o‘zbek tilida!', };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={inter.className}>
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  );
}
