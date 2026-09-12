'use client';


// interface dataSettingProps {
//     dataImage: string;
//     name: string;
// }
import { ProfileSetting , EditProfile} from "@/lib/apis";
import { Spinner } from "@/components/ui/spinner"
import { Ingrid_Darling } from "next/font/google";
import Image from "next/image";
import { useState } from "react";



export default function ProfileSettingsPage() {
    
    const [data , loding] = ProfileSetting();
    const [disable , setDisable] = useState(true)
    
    // console.log(data)

    if (loding){
        return (<Spinner />)
    }
    if (disable){
      console.log('hello') 
    }
    

    return <div>
        <button onClick={() => setDisable(!disable)}>{disable ? "edit" : 'finished'}</button> <br />
      <form action="put" onSubmit={EditProfile}>
        <input
  name="name"
  disabled={disable}
  defaultValue={data?.name || ""}
/>

<input
  name="username"
  disabled={disable}
  defaultValue={data?.username || ""}
/>

<input
  name="age"
  type="number"
  disabled={disable}
  defaultValue={data?.age || ""}
/>

<input
  name="gender"
  disabled={disable}
  defaultValue={data?.gender || ""}
/>
        <button type="submit" className={disable ? "invisible" : 'visible' }>{!disable && 'finished' }</button>
      </form>
    </div>
 
}

