import { IBM_Plex_Mono, Inter_Tight, Fraunces } from "next/font/google";

export const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });
export const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
export const serif = Fraunces({ subsets: ["latin"], weight: ["600"], variable: "--font-serif" });
