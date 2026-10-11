import { Nunito } from "next/font/google"
import './globals.css'

const nunito = Nunito({
	subsets: ["latin"],
	weight: ['500', '600', '800']
})

export default function RootLayout({ children }: { children: React.ReactNode; }) {
	return (
		<html lang="en">
			<meta name="viewport" content="width=device-width, initial-scale=1.0" />
			<body className={`bg-(--light-mode) ${nunito.className}`}>{children}</body>
		</html>
	);
}