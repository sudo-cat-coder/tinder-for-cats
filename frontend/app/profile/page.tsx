"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  getProfile,
  updateProfile,
  getPreference,
  createPreference,
  updatePreference,
  type ProfileData,
  type PreferenceData,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Save, Cat, AlertCircle } from "lucide-react";

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    setError("");
    getProfile(user.id)
      .then((data) => {
        setProfile(data);
      })
      .catch((err) => {
        console.error("Failed to load profile", err);
        const status = err?.response?.status;
        if (status === 401) {
          setError("Session expired. Please log in again.");
        } else if (status === 404) {
          setError("Profile not found. Please sign up again.");
        } else {
          setError("Failed to load profile. Is the backend running?");
        }
      })
      .finally(() => setLoading(false));
  }, [user]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setMessage("");
    setError("");

    const form = new FormData(e.currentTarget);
    const fd = new FormData();

    const name = form.get("name") as string;
    const username = form.get("username") as string;
    const bio = form.get("bio") as string;
    const gender = form.get("gender") as string;
    const age = form.get("age") as string;

    if (name !== null) fd.append("name", name);
    if (username !== null) fd.append("username", username);
    if (bio !== null) fd.append("bio", bio);
    if (gender) fd.append("gender", gender);
    if (age) fd.append("age", age);

    const avatarFile = form.get("avatar") as File;
    if (avatarFile && avatarFile.size > 0) {
      fd.append("avatar", avatarFile);
    }

    try {
      const updated = await updateProfile(profile.user, fd);
      setProfile(updated);
      setMessage("Profile updated successfully!");
    } catch (err: unknown) {
      console.error("Update failed", err);
      let msg = "Failed to update profile.";
      if (err && typeof err === "object" && "response" in err) {
        const resp = (err as { response?: { data?: unknown } }).response;
        if (resp?.data && typeof resp.data === "object") {
          const data = resp.data as Record<string, unknown>;
          const messages = Object.entries(data)
            .map(
              ([k, v]) =>
                `${k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`
            )
            .join(" | ");
          if (messages) msg = messages;
        }
      }
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || !user || loading) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin">
            <Cat className="size-12 text-pink-400" />
          </div>
          <p className="text-muted-foreground text-sm">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <AlertCircle className="size-12 text-destructive" />
          <p className="text-destructive font-medium">{error}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <p className="text-muted-foreground">Profile not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>Edit your profile information</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-3">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Avatar preview"
                  className="size-24 rounded-full object-cover ring-2 ring-pink-300"
                />
              ) : profile.avatar ? (
                <img
                  src={`http://localhost:8000${profile.avatar}`}
                  alt="Your avatar"
                  className="size-24 rounded-full object-cover ring-2 ring-pink-300"
                />
              ) : (
                <div className="flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-purple-100 text-4xl ring-2 ring-pink-300">
                  🐱
                </div>
              )}
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel>Avatar</FieldLabel>
                <input
                  type="file"
                  name="avatar"
                  accept="image/*"
                  className="flex h-8 w-full rounded-lg border border-stone-500 bg-transparent px-2.5 py-1 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1 file:text-primary-foreground file:text-sm file:font-medium file:cursor-pointer hover:file:bg-primary/80"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setAvatarPreview(URL.createObjectURL(file));
                    } else {
                      setAvatarPreview(null);
                    }
                  }}
                />
              </Field>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input
                  name="name"
                  defaultValue={profile.name ?? ""}
                  placeholder="Your name"
                />
              </Field>
              <Field>
                <FieldLabel>Username</FieldLabel>
                <Input
                  name="username"
                  defaultValue={profile.username ?? ""}
                  placeholder="@username"
                />
              </Field>
              <Field>
                <FieldLabel>Bio</FieldLabel>
                <Input
                  name="bio"
                  defaultValue={profile.bio ?? ""}
                  placeholder="Tell us about yourself"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>Gender</FieldLabel>
                  <select
                    name="gender"
                    defaultValue={profile.gender || "NONE"}
                    className="h-8 w-full rounded-lg border border-stone-500 bg-transparent px-2.5 py-1 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="NONE">Prefer not to say</option>
                  </select>
                </Field>
                <Field>
                  <FieldLabel>Age</FieldLabel>
                  <Input
                    name="age"
                    type="number"
                    min={1}
                    defaultValue={profile.age || 1}
                  />
                </Field>
              </div>
            </FieldGroup>

            {message && (
              <p className="text-sm text-center text-green-600">{message}</p>
            )}
            {error && (
              <p className="text-sm text-center text-destructive">{error}</p>
            )}

            <Button type="submit" disabled={saving}>
              <Save className="mr-2 size-4" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <PreferencesSection profileId={profile.user} />
    </div>
  );
}

// ===================== Preferences Section =====================

function PreferencesSection({ profileId }: { profileId: number }) {
  const [prefs, setPrefs] = useState({
    hobbies: "",
    job: "",
    city: "",
    country: "",
  });
  const [prefId, setPrefId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getPreference(profileId)
      .then((data) => {
        // getPreference with id returns the raw UserPreference data
        if (data && "job" in data) {
          const d = data as PreferenceData;
          setPrefId(d.profile); // profile ID is the PK for UserPreference via OneToOne
          setPrefs({
            hobbies:
              typeof d.hobbies === "object"
                ? JSON.stringify(d.hobbies, null, 2)
                : String(d.hobbies || ""),
            job: d.job || "",
            city: d.city || "",
            country: d.country || "",
          });
        }
      })
      .catch(() => {
        // Preferences don't exist yet — that's fine
      })
      .finally(() => setLoading(false));
  }, [profileId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const form = new FormData(e.currentTarget);
    const hobbiesRaw = form.get("hobbies") as string;

    let hobbies: Record<string, unknown> = {};
    try {
      if (hobbiesRaw.trim()) hobbies = JSON.parse(hobbiesRaw);
    } catch {
      setError("Hobbies must be valid JSON (e.g. {\"reading\": true})");
      setSaving(false);
      return;
    }

    const payload = {
      profile: profileId,
      hobbies,
      job: form.get("job") as string,
      city: form.get("city") as string,
      country: form.get("country") as string,
    };

    try {
      if (prefId) {
        // Update existing preferences
        await updatePreference(prefId, payload);
      } else {
        // Create new preferences
        await createPreference(payload);
      }
      setMessage("Preferences saved!");
    } catch (err) {
      console.error("Preferences save failed", err);
      setError("Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-6">
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="animate-spin">
              <Cat className="size-8 text-pink-300" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Add your hobbies, job, and location</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Job</FieldLabel>
                <Input
                  name="job"
                  defaultValue={prefs.job}
                  placeholder="e.g. Software Engineer"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>City</FieldLabel>
                  <Input
                    name="city"
                    defaultValue={prefs.city}
                    placeholder="e.g. New York"
                  />
                </Field>
                <Field>
                  <FieldLabel>Country</FieldLabel>
                  <Input
                    name="country"
                    defaultValue={prefs.country}
                    placeholder="e.g. USA"
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel>Hobbies (JSON)</FieldLabel>
                <Input
                  name="hobbies"
                  defaultValue={prefs.hobbies}
                  placeholder='{"reading": true, "gaming": true}'
                />
              </Field>
            </FieldGroup>

            {message && (
              <p className="text-sm text-center text-green-600">{message}</p>
            )}
            {error && (
              <p className="text-sm text-center text-destructive">{error}</p>
            )}

            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Preferences"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
