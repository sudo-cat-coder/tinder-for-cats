"use client";


import { useEffect, useState } from "react";
import axios from "axios";


const API_URL_USER = 'http://127.0.0.1:8000/user/api/v1'

export function ProfileSetting(){
    const [data, setdata] = useState()
    const [loding, setLoding] = useState(true)
    useEffect(() => {
        
        const access = localStorage.getItem('access')
        axios.get(`${API_URL_USER}/my-profile` , {headers : {'Authorization' : `Bearer ${access}`}})
        .then((res) => setdata(res.data)).finally(() => setLoding(false))
    } , [])
    return [data , loding ]
}



export async function SignUp(event:any){
    event.preventDefault();
    const form = new FormData(event.target)
    const formData = Object.fromEntries(form.entries())
    
    const post = (await axios.post(`${API_URL_USER}/signup` , formData))
    console.log(post.data.user.access)
    localStorage.setItem('access' , post.data.user.access)
    localStorage.setItem('refresh' , post.data.user.refresh)
    
  }

export async function EditProfile(event:any){
    event.preventDefault();
    const form = new FormData(event.target)
    const formData = Object.fromEntries(form.entries())

    const access = localStorage.getItem('access')
    console.log(formData)
    const put = (await axios.put(`${API_URL_USER}/my-profile` , formData ,
       {headers : {'Authorization' : `Bearer ${access}`}} ))
    

}