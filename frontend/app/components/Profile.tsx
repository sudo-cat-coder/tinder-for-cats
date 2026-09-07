'use client' ;

import { useEffect , useState } from "react";
import axios from "axios";
import ProfileCard from "./ProfileCard";


export default function Pofile(){
    const [profile , setProfile] = useState([])

    useEffect(() => {axios.get('http://localhost:8000/user/api/v1/profile' , 
      { headers: { 'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzg4Nzg4NDE2LCJpYXQiOjE3ODg3ODgxMTYsImp0aSI6ImY4MWQzNzljNGE2MzRlZWI5MWUyNzU1NTdlZDQyNzY1IiwidXNlcl9pZCI6IjEifQ.WvMzFwMcuu4LeOcpFapNk0MVGc14LyvewKw4wuYYZCk` }})
    .then((res) => {setProfile(res.data) ;console.log(res.data)} ) } , [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex flex-wrap justify-center gap-6">
        {profile.map((profile) => (
          <ProfileCard key={profile.user} user={profile} />
        ))}
      </div>
    </div>
  );
}