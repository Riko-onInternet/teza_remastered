"use client";

import { Glass } from "@/components/glass";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="h-[700px] bg-neutral-800 overflow-hidden relative">
        <video
          src="/video/banner.webm"
          autoPlay
          loop
          muted
          className="opacity-50 bg-black z-10 absolute inset-0 w-full h-full object-cover"
        />
        <div className="w-full h-96 z-20 absolute bottom-6 left-0">
          <div className="max-w-[1400px] w-full mx-auto h-full flex flex-col justify-center items-center gap-4">
            <p className="font-anton text-8xl">RENDIAMO QUESTO EPICO!</p>
            <p className="text-xl max-w-[500px] text-center">
              Teza Esports è un team italiano competitivo, che unisce
              l&apos;eccellenza nel gaming a una solida community di giocatori e
              creatori.
            </p>
            <div className="flex justify-center items-center gap-4">
              <Link href="/" className="w-fit">
                <Glass className="rounded-full" classColor="bg-red-500">
                  Unisciti a noi
                </Glass>
              </Link>
              <Link href="/" className="w-fit cursor">
                <Glass>Scopri di più 2</Glass>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
