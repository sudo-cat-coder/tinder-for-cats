"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { getAllProfiles, addLike, type ProfileData } from "@/lib/api";
import ProfileCard from "../components/ProfileCard";
import { Button } from "@/components/ui/button";
import { RefreshCw, Cat } from "lucide-react";

export default function BrowsePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profiles, setProfiles] = useState<ProfileData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [swipedIds, setSwipedIds] = useState<Set<number>>(new Set());

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllProfiles();
      // Filter out the current user's own profile
      const filtered = user ? data.filter((p) => p.user !== user.id) : data;
      setProfiles(filtered);
      setCurrentIndex(0);
      setSwipedIds(new Set());
    } catch (err) {
      console.error("Failed to load profiles", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) fetchProfiles();
  }, [user, fetchProfiles]);

  const handleLike = async () => {
    const profile = profiles[currentIndex];
    if (!profile) return;
    try {
      await addLike(profile.user);
    } catch (err) {
      console.error("Like failed", err);
    }
    setSwipedIds((prev) => new Set(prev).add(profile.user));
    setCurrentIndex((i) => i + 1);
  };

  const handlePass = () => {
    const profile = profiles[currentIndex];
    if (!profile) return;
    setSwipedIds((prev) => new Set(prev).add(profile.user));
    setCurrentIndex((i) => i + 1);
  };

  const currentProfile = profiles[currentIndex];
  const hasMore = currentIndex < profiles.length;

  if (authLoading || !user) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[85vh] max-w-lg flex-col items-center justify-center px-4 py-8">
      {loading ? (
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin">
            <Cat className="size-12 text-pink-400" />
          </div>
          <p className="text-muted-foreground">Finding cats near you...</p>
        </div>
      ) : !hasMore ? (
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="text-6xl">🐱</span>
          <h2 className="text-2xl font-bold">No more cats!</h2>
          <p className="text-muted-foreground">
            You&apos;ve seen all available cats. Check back later for new ones.
          </p>
          <Button onClick={fetchProfiles} className="mt-2">
            <RefreshCw className="mr-2 size-4" />
            Refresh
          </Button>
        </div>
      ) : (
        <div className="w-full">
          <ProfileCard
            key={currentProfile.user}
            profile={currentProfile}
            onLike={handleLike}
            onPass={handlePass}
          />
          <div className="mt-4 text-center text-sm text-muted-foreground">
            {currentIndex + 1} / {profiles.length}
          </div>
        </div>
      )}
    </div>
  );
}
