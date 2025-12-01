import './globals.css'

export const metadata = {
  title: 'Synapsetech | AI-Powered DinOps & Automation',
  description: 'Empowering businesses through intelligent automation and DinOps technology.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-100 font-sans">{children}</body>
    </html>
  )
}
