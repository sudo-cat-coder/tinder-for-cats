'use client' ;

import { useEffect , useState } from "react";
import { getAllProfiles, type ProfileData } from "@/lib/api";
import ProfileCard from "./ProfileCard";


export default function Profile(){
    const [profiles , setProfiles] = useState<ProfileData[]>([])

    useEffect(() => { getAllProfiles().then(setProfiles).catch(console.error) }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex flex-wrap justify-center gap-6">
        {profiles.map((p) => (
          <ProfileCard key={p.user} profile={p} showActions={false} />
        ))}
      </div>
    </div>
  );
}