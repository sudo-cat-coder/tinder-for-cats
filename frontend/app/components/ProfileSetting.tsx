'use client';


// interface dataSettingProps {
//     dataImage: string;
//     name: string;
// }
import { ProfileSetting} from "@/lib/apis";
import { Spinner } from "@/components/ui/spinner"
import { Ingrid_Darling } from "next/font/google";
import Image from "next/image";


export default function ProfileSettingsPage() {
    
    const [data , loding] = ProfileSetting();
    
    console.log(data)

    if (loding){
        return (<Spinner />)
    }
    

    return <div>
      <h1>{data?.name || "No name"}</h1>

      <p>Username: {data?.username || "No username"}</p>
      <p>Bio: {data?.bio || "No bio"}</p>
      <p>Gender: {data?.gender}</p>
      <p>Age: {data?.age}</p>
      <p>Likes: {data?.likes}</p>

      {data?.avatar ? (
        <img src={data?.avatar} alt="data avatar" />
      ) : (
        <Image width={80} height={30} src="/home/cat/Documents/tinder-for-cats/asset/picture/profile default.webp" alt="data avatar" />
      )}
    </div>
 
}

