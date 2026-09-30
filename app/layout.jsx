import './globals.css';

export const metadata = {
  title: 'Emperor Smart Solution | Enterprise Digital Engineering & Technology',
  description: 'Emperor Smart Solution - High-end digital engineering, solutions, and enterprise technology company.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#fcfdfe] text-slate-900 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
