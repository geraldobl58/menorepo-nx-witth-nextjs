import './global.css';
import { Header } from '@crivo/ui-header';
import { ThemeProvider, cn, fontSans, fontMono } from '@crivo/ui';

export const metadata = {
  title: 'Crivo CRM',
  description: 'CRM zone — Nx + Next.js Multi-Zones',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn('antialiased', fontMono.variable, 'font-sans', fontSans.variable)}
    >
      <body>
        <ThemeProvider>
          <Header current="crm" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
