import React ,{useState,useEffect} from 'react'
import axios from 'axios'
export default function Doctors() {
    useEffect(()=>{
        fetchDoctors()
     },[])
    const [doctors,setDoctors]=useState([])
    function fetchDoctors(){
        axios.get("https://doc-back1.onrender.com/doctors")
        .then((res)=>{
            console.log(res.data)
            setDoctors(res.data) 
            // let doc=res.data 
            //  doc.map((i) => {
            //  document.write(i.name + " " + i.salary + " " +i.specialization + "<br>")
               
            //  })
        })
    }
  return (
    <div></div>
  )
}