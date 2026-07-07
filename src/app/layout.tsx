import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/Toast';
import { AppLayout } from '@/components/AppLayout';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Test Case Viewer - Notion Workspace',
  description: 'Platform offline bergaya Notion untuk melihat spesifikasi testcase Qase Anda',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full bg-[#fcfcfb] text-[#37352f]">
      <body className={`${inter.className} min-h-full bg-[#fcfcfb] text-[#37352f] antialiased`}>
        <ToastProvider>
          <AppLayout>{children}</AppLayout>
        </ToastProvider>
      </body>
    </html>
  );
}
