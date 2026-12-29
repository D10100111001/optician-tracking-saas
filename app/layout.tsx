import './globals.css';
import type { Metadata } from 'next';
import { Sidebar } from '@/components/sidebar';
import { ThemeProvider } from '@/components/theme-provider';


export const metadata: Metadata = {
  title: 'Zendenta - Dental Clinic Management',
  description: 'Modern dental clinic management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="light">
          <div className="flex min-h-screen flex-col md:flex-row">
            <Sidebar />
            <main className="min-w-0 flex-1 bg-gray-50">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}