import { Poppins } from 'next/font/google';

/** Vaapsi's own typeface, for anything that belongs to the brand. */
export const poppins = Poppins({ subsets: ['latin'], weight: ['200', '400', '500', '600', '700', '800'], display: 'swap', preload: false });
