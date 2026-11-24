import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Elif Rayman | Dentistry & Dental Tourism', description: 'Dental care information, international patient guidance and Vividenta Dental Clinic in İstanbul.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html suppressHydrationWarning><body>{children}</body></html>; }
