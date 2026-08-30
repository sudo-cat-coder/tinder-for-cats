import { useState } from "react"
import axios from "axios"
import type { UserData } from "@/lib/api"

export function useData(){

    const [data,setData] = useState<UserData | UserData[]>([])
    const [all , setAll] = useState(false)
    const [loding,setLoding] = useState(false)

    const fetchdata = () => {

        const fetchAllData = async ()=> {
            setLoding(true)
            const fetchedData = await axios.get('http://127.0.0.1:8000/user/api/v1') ;
            setLoding(false)
            setData(fetchedData.data)
        }
        const fetchSingleData = async ()=> {
            setLoding(true)
            const fetchedData = await axios.get('http://127.0.0.1:8000/user/api/v1/1') ;
            setLoding(false)
            setData(fetchedData.data)
        }
        if (all){
            fetchAllData()
            return
        }
        fetchSingleData()}

        return {all , data,loding , fetchdata,setAll}

}
