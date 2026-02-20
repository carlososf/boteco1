import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
    subsets: ["latin"],
    style: ["normal", "italic"],
    weight: ["400", "600", "700", "900"],
    variable: "--font-playfair"
});

export const metadata: Metadata = {
    title: "[NOME_DO_BAR] - Bar de SP de verdade",
    description: "Cerveja trincando, porção pesada, resenha de esquina. Reserva sua mesa!",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className="scroll-smooth">
            <body className={`${inter.variable} ${playfair.variable} font-sans bg-carvao text-azulejo relative`}>
                {/* Textura de fundo estilo lambe-lambe / sujo mas discreto */}
                <div className="fixed inset-0 pointer-events-none textura-lambe z-0"></div>
                <div className="relative z-10 flex flex-col min-h-screen">
                    {children}
                </div>
            </body>
        </html>
    );
}
