import './globals.css'

export const metadata = {
  title: 'Binary Clock',
  description: 'Clock with binary display',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
