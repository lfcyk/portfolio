import './globals.css'

export const metadata = {
  title: 'Willa Waliyadin',
  description: 'Automotive software engineer specializing in model-based development, control-system verification, and ADAS.',
}

export default function RootLayout({ children }) {
 return (
    <html lang="en" >
      <body>{children}</body>
    </html>
  )
}
