import React from 'react'
import Navbar from './Navbar'
import Doctorcard from './Doctorcard'
import AddDoctor from './AddDoctor'
import Patients from './Patients'
import Doctors from './Doctors'
export default function App() {
  return (
    <div>
      <Navbar/>
       <AddDoctor/>
      <Patients/>
      <Doctors/>
      <Doctorcard Name="geetha" age="35" gender="female"  specialization="heart"/>
      <Doctorcard Name="priya" age="22" gender="female"  specialization="kidney"/>
      <Doctorcard Name="venu" age="40" gender="male"  specialization="liver"/> 
    </div>
  )
}
