import React from 'react'

export default function Doctorcard (props) {
  return (
    <div>

        <p>Name:{props.Name}</p>
        <p>Age:{props.age}</p>
        <p>Gender:{props.gender}</p>
        <p>Specialization:{props.specialization}</p>
       
    </div>
  )
}
