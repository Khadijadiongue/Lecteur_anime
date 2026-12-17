import Image from "next/image";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FavoritesProvider } from "@/components/favorites-provider";
import { ANYA_PORTRAIT_URL } from "@/lib/anime";
import { getTrendingAnime } from "@/lib/anilist";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sama Anime",
  description: "Découvrez les tendances anime, recherchez un titre et retrouvez vos favoris.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const trending = await getTrendingAnime();
  const backdropImages =
    trending.ok
      ? trending.items.flatMap((anime) =>
          anime.imageUrl ? [{ id: anime.id, title: anime.title, url: anime.imageUrl }] : [],
        )
      : [];
  const fallbackImages =
    backdropImages.length > 0
      ? backdropImages
      : [{ id: 0, title: "Anya Forger", url: ANYA_PORTRAIT_URL }];

  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <div aria-hidden="true" className="site-backdrop">
          {fallbackImages.map((anime, index) => (
            <Image
              alt=""
              className="site-backdrop-image"
              fill
              key={anime.id}
              priority={index === 0}
              sizes="100vw"
              src={anime.url}
              style={{ animationDelay: `${index * 5}s` }}
              unoptimized
            />
          ))}
        </div>
        <FavoritesProvider>{children}</FavoritesProvider>
      </body>
    </html>
  );
}
