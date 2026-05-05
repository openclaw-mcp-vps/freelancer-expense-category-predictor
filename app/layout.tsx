import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TaxCat AI — Predict Tax Categories for Freelancer Expenses',
  description: 'AI-powered expense categorization for freelancers and independent contractors. Automatically predict tax categories and discover deduction opportunities.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6bedcf52-d03e-40c9-bd05-ea24807279d6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
