"use client";

import { Heart, X, MapPin } from "lucide-react";
import type { ProfileData } from "@/lib/api";

interface ProfileCardProps {
  profile: ProfileData;
  onLike?: () => void;
  onPass?: () => void;
  showActions?: boolean;
}

export default function ProfileCard({ profile, onLike, onPass, showActions = true }: ProfileCardProps) {
  const genderEmoji = profile.gender === "MALE" ? "♂" : profile.gender === "FEMALE" ? "♀" : "";

  return (
    <div className="relative w-full max-w-sm mx-auto overflow-hidden rounded-3xl bg-card shadow-xl ring-1 ring-foreground/10">
      {/* Avatar */}
      <div className="relative aspect-[3/4] overflow-hidden">
        {profile.avatar ? (
          <img
            src={profile.avatar}
            alt={profile.name || "Cat"}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100">
            <span className="text-8xl">🐱</span>
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Profile info at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold">{profile.name || "Anonymous Cat"}</h2>
            {profile.age && <span className="text-lg opacity-80">{profile.age}</span>}
            {genderEmoji && <span className="text-lg opacity-80">{genderEmoji}</span>}
          </div>
          {profile.username && (
            <p className="text-sm opacity-70">@{profile.username}</p>
          )}
          {profile.bio && (
            <p className="mt-1 text-sm opacity-80 line-clamp-2">{profile.bio}</p>
          )}
          <div className="mt-2 flex items-center gap-3 text-xs opacity-60">
            <span className="flex items-center gap-1">
              <Heart className="size-3" /> {profile.likes}
            </span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      {showActions && (
        <div className="flex items-center justify-center gap-6 p-4">
          <button
            onClick={onPass}
            className="flex size-14 items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110 hover:shadow-lg active:scale-95"
          >
            <X className="size-7 text-red-400" />
          </button>
          <button
            onClick={onLike}
            className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-red-500 shadow-md transition-all hover:scale-110 hover:shadow-lg active:scale-95"
          >
            <Heart className="size-8 text-white" />
          </button>
        </div>
      )}
    </div>
  );
}
