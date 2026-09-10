'use client';


// interface ProfileSettingProps {
//     profileImage: string;
//     name: string;
// }
import {ProfileSetting} from "@/lib/apis";
import { Spinner } from "@/components/ui/spinner"


export default function ProfileSettingsPage() {
    
    const [data , loding] = ProfileSetting();

    if (loding){
        return (<Spinner />)
    }
    
    

    return <>
    
    <div>
        {data?.user}
    </div>
    
    </>

}