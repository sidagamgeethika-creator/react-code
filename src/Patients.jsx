import React, { useState, useEffect } from 'react'
import axios from 'axios'
export default function Patients() {
    useEffect(() => {
        fetchPatients()
    }, [])
    const [patients, setPatients] = useState([])
    function fetchPatients() {
        axios.get("https://doc-back1.onrender.com/patients")
            .then((res) => {
                console.log(res.data)
                setPatients(res.data)
            })
    }
    return (
        <div className='container mt-3 '>
            <div className='row row-col-1 row-cols-sm-2 row-cols-md-4 g-3 '>
                {
                    patients.length == 0 ? (
                        <p>NoData</p>
                    ) : (
                        patients.map((i) =>(
                            <div className='col' key={i.id}>
                <div className='card p-3'>
                    <p>PatientName:{i.name}</p>
                    <p>Age:{i.age}</p>
                    <p>DoctorAllocated:{i.doctor.name}</p>
                </div>

            </div>
            ))
                    )
}

        </div>
    </div >
  )
}
