'use client';

import { useData } from "./useHook";
import type { UserData } from "@/lib/api";

export default function Card(){
    
    const {all , data,loding , fetchdata,setAll} = useData()
    

    return <>
    
    {Array.isArray(data) && data.length > 1 ? (data as UserData[]).map( (res) => <h1 key={res.id || res.email}> {res.id} : {res.email}</h1> ) : <h1>{(data as UserData).email}</h1>}
    {loding || <h1>Loading...</h1>}
    <button className='bg-blue-500 text-white p-2 rounded max-w-lg' onClick={() => {fetchdata() ;setAll(!all) }}>{all ? 'all' : 'single one'}</button>

    
        </>
}