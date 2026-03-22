import './globals.css'

export const metadata = {
  title: {
    default: 'QuickRevise — GATE Engineering Notes',
    template: '%s | QuickRevise',
  },
  description: 'Free concept notes, key formulas, and GATE PYQs for all core engineering branches — CS, ECE, EE, ME, CE, Mathematics.',
  keywords: ['GATE preparation', 'engineering notes', 'GATE CSE', 'GATE ECE', 'GATE ME', 'free study material'],
  openGraph: {
    type: 'website',
    siteName: 'QuickRevise',
    locale: 'en_IN',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
