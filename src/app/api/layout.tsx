export const metadata = {
  title: 'AI Image Generator',
  description: 'Generate amazing AI images with DALL-E 3',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}