import { Toaster } from 'sonner'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position='top-right' id='toastNormal' />
        <Toaster position='top-center' id='toastConfirm' />
      </body>
    </html>
  )
}