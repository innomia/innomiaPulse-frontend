import Providers from '@/components/Providers';
import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Innomia Pulse',
  description: 'SaaS Sales Manager',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
