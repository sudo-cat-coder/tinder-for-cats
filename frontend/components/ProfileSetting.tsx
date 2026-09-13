
"use client";

import { ProfileSetting, EditProfile } from "@/lib/apis";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";

export default function ProfileSettingsPage() {
  const [data, loading] = ProfileSetting();
  const [editing, setEditing] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Profile not found</p>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await EditProfile(e);

    setEditing(false);
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-10">
      <div className="mx-auto max-w-xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Profile
            </h1>

            <p className="mt-1 text-sm text-zinc-400">
              Manage your profile information
            </p>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-xl bg-white px-5 py-2.5
                         font-medium text-black
                         transition hover:bg-zinc-200"
            >
              Edit profile
            </button>
          )}
        </div>

        {/* Profile Card */}
        <div className="rounded-3xl border border-zinc-800
                        bg-zinc-900 p-6 shadow-xl">

          {/* Avatar */}
          <div className="mb-8 flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center
                            rounded-full bg-zinc-800 text-3xl font-bold">
              {data.name?.charAt(0).toUpperCase() || "?"}
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              {data.name || "Unnamed user"}
            </h2>

            <p className="text-sm text-zinc-500">
              @{data.username || "username"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Name
              </label>

              <input
                name="name"
                disabled={!editing}
                defaultValue={data.name || ""}
                className="w-full rounded-xl border border-zinc-800
                           bg-zinc-950 px-4 py-3
                           outline-none transition
                           focus:border-zinc-500
                           disabled:cursor-not-allowed
                           disabled:opacity-60"
              />
            </div>

            {/* Username */}
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Username
              </label>

              <input
                name="username"
                disabled={!editing}
                defaultValue={data.username || ""}
                className="w-full rounded-xl border border-zinc-800
                           bg-zinc-950 px-4 py-3
                           outline-none transition
                           focus:border-zinc-500
                           disabled:cursor-not-allowed
                           disabled:opacity-60"
              />
            </div>

            {/* Age */}
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Age
              </label>

              <input
                name="age"
                type="number"
                disabled={!editing}
                defaultValue={data.age || ""}
                className="w-full rounded-xl border border-zinc-800
                           bg-zinc-950 px-4 py-3
                           outline-none transition
                           focus:border-zinc-500
                           disabled:cursor-not-allowed
                           disabled:opacity-60"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Gender
              </label>

              <select
                name="gender"
                disabled={!editing}
                defaultValue={data.gender}
                className="w-full rounded-xl border border-zinc-800
                           bg-zinc-950 px-4 py-3
                           outline-none transition
                           focus:border-zinc-500
                           disabled:cursor-not-allowed
                           disabled:opacity-60"
              >
                <option value="FEMALE">Female</option>
                <option value="MALE">Male</option>
                <option value="NONE">Prefer not to say</option>
              </select>
            </div>

            {/* Bio */}
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Bio
              </label>

              <textarea
                name="bio"
                disabled={!editing}
                defaultValue={data.bio || ""}
                rows={4}
                className="w-full resize-none rounded-xl
                           border border-zinc-800
                           bg-zinc-950 px-4 py-3
                           outline-none transition
                           focus:border-zinc-500
                           disabled:cursor-not-allowed
                           disabled:opacity-60"
              />
            </div>

            {/* Likes */}
            <div className="flex items-center justify-between
                            rounded-xl bg-zinc-950 px-4 py-3">
              <span className="text-zinc-400">
                Likes
              </span>

              <span className="font-semibold">
                {data.likes}
              </span>
            </div>

            {/* Buttons */}
            {editing && (
              <div className="flex gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex-1 rounded-xl border
                             border-zinc-700 px-4 py-3
                             font-medium transition
                             hover:bg-zinc-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-white
                             px-4 py-3 font-medium text-black
                             transition hover:bg-zinc-200"
                >
                  Save changes
                </button>

              </div>
            )}

          </form>
        </div>
      </div>
    </main>
  );
}
