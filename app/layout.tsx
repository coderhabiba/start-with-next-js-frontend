import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar'; 
import { Toaster } from 'react-hot-toast';
import { Footer } from '@/components/Footer';


const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        <Toaster position="top-center" />  
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
