import { Nunito } from "next/font/google"

const nunito = Nunito({
	subsets: ["latin"],
	weight: ['500', '600', '800']
})

export default function RootLayout({ children }: { children: React.ReactNode; }) {
	return (
		<html lang="en">
			<body className={nunito.className}>{children}</body>
		</html>
	);
}