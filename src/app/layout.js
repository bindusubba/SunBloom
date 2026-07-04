import { Poppins, Outfit } from 'next/font/google';
import '@/styles/globals.css';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import Toast from '@/components/Toast/Toast';

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const outfit = Outfit({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'SunBloom — Bloom Into Summer Style',
  description: 'Discover trendy, lightweight, breathable, and comfortable summer clothing for men, women, and kids at SunBloom.',
  keywords: 'summer clothing, fashion, e-commerce, sunbloom, sundresses, t-shirts, shorts, sandals, hats, sunglasses',
  openGraph: {
    title: 'SunBloom — Bloom Into Summer Style',
    description: 'Discover trendy, lightweight, breathable, and comfortable summer clothing for men, women, and kids at SunBloom.',
    type: 'website',
    url: 'https://sunbloom.com',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`} data-theme="light">
      <body>
        <ToastProvider>
          <ThemeProvider>
            <CartProvider>
              <WishlistProvider>
                <Navbar />
                <main>{children}</main>
                <Footer />
                <ScrollToTop />
                <Toast />
              </WishlistProvider>
            </CartProvider>
          </ThemeProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
