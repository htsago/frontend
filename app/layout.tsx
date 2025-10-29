import './globals.css'

export const metadata = {
  title: 'Course AI Assistant',
  description: 'Dein intelligenter Lernbegleiter für Kurse, Zertifikate und Experten',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="antialiased">{children}</body>
    </html>
  )
}
