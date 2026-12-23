import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Patients from './Patients'
import AddDoctor from './AddDoctor'
import Navbar from './Navbar'
export default function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
     <Route  path='/' element/>
     <Route path='/patients' element={<Patients/>}/>
      <Route path='/add-doctor' element={<AddDoctor/>}/>
   </Routes>
    </BrowserRouter>
   
  )
}











// import React from 'react'
// import Navbar from './Navbar'
// // import Doctorcard from './Doctorcard'
// // import AddDoctor from './AddDoctor'
// import Patients from './Patients'
// // export default function App() {
// //   return (
// //     <div>
// //       <Navbar/>
// //        {/* <AddDoctor/> */}
// //       <Patients/>
// //       {/* <Doctors/> */}
// //       {/* <Doctorcard Name="geetha" age="35" gender="female"  specialization="heart"/>
// //       <Doctorcard Name="priya" age="22" gender="female"  specialization="kidney"/>
// //       <Doctorcard Name="venu" age="40" gender="male"  specialization="liver"/>  */}
// //     </div>
// //   )
// // }
