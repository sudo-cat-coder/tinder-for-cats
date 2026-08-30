"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Heart, Cat, MessageCircle, Shield } from "lucide-react";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-[85vh] flex-col items-center justify-center px-4 py-12">
      <div className="mx-auto max-w-2xl text-center">
        {/* Hero */}
        <div className="mb-8 flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 shadow-lg">
            <Cat className="size-12 text-white" />
          </div>
        </div>

        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Find your purrfect{" "}
          <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
            match
          </span>
        </h1>

        <p className="mt-6 text-lg text-muted-foreground max-w-md mx-auto">
          The dating app for cats. Swipe through profiles, like your favorites, and find your feline soulmate.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          {user ? (
            <Link href="/browse">
              <Button size="lg" className="px-8">
                <Heart className="mr-2 size-5" />
                Start Swiping
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/signup">
                <Button size="lg" className="px-8">
                  Get Started
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="px-8">
                  Sign In
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-pink-100 dark:bg-pink-900/30">
              <Heart className="size-6 text-pink-500" />
            </div>
            <h3 className="font-semibold">Swipe to Like</h3>
            <p className="text-sm text-muted-foreground">
              Browse cat profiles and tap the heart to show interest
            </p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
              <MessageCircle className="size-6 text-purple-500" />
            </div>
            <h3 className="font-semibold">Match & Chat</h3>
            <p className="text-sm text-muted-foreground">
              When you both like each other, it&apos;s a match!
            </p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-rose-100 dark:bg-rose-900/30">
              <Shield className="size-6 text-rose-500" />
            </div>
            <h3 className="font-semibold">Safe & Fun</h3>
            <p className="text-sm text-muted-foreground">
              A playful space for cats everywhere
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
