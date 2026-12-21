import React, { useState } from 'react'

export default function AddDoctor() {
    const [name, setName] = useState("")
    const [salary, setSalary] = useState("")
    const [gender, setGender] = useState("")
    const [age, setAge] = useState("")
    const [specialization, setSpecialization] = useState("")
    function handleSubmit() {
        console.logn(name, salary, age, gender, specialization)
    }
    return (
    <div className='container d-flex justify-content-center '>
        <div className='col-12 col-md-6'>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Name</label> <br />
                <input type="text" className='form-control' placeholder='enter doctor name' name="name" onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Salary</label><br />
                <input type="text" className='form-control' placeholder='enter doctor salary' name="salary" onChange={(e) => setSalary(e.target.value)} />
            </div>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Gender</label><br />
                <input type="text" className='form-control' placeholder='enter doctor gender' name="gender" onChange={(e) => setGender(e.target.value)} />
            </div>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Age</label><br />
                <input type="text" className='form-control' placeholder='enter doctor age' name="age" onChange={(e) => setAge(e.target.value)} />
            </div>
            <div className="mb-3">
                <label for="exampleInputEmail1" class="form-label">Specialization</label><br />
                <input type="text" className='form-control' placeholder='enter doctor specialization' name="specialization" onChange={(e) => setSpecialization(e.target.value)} />
            </div>
            <div className='btn d-flex justify-content-center col-6 mx-auto'>
            <button  className='btn btn-success'onClick={handleSubmit}>submit</button>
            </div>
        </div>
</div>

    )
}
