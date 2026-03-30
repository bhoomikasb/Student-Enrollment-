import React, { useState } from "react";
import "../styles/AddStudent.css"
import axios from "axios";
import { useNavigate } from "react-router-dom";
const AddStudent = () => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  let navigate=useNavigate()
  function handleform(e){
    e.preventDefault()
    let user={name,email,department,course}
    axios.post("http://127.0.0.1:8000/api/createStudent/",user)
    .then(()=>{
      navigate('/view')
      setName("")
      setDepartment("")
      setEmail("")
      setCourse("")

    })
    .catch(err=>console.log(err))
  }
  return (
    <div className="container">
      <div className="form-card">
        <h2>Add Student</h2>

        <form onSubmit={handleform}>
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Username" required value={name} onChange={(e)=>{
                  setName(e.target.value)
              }}/>
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email ID" required value={email} onChange={(e)=>{
                 setEmail( e.target.value)
              }}
            />
          </div>

          <div className="input-group">
            <label>Department</label>
            <input
              type="text"
              placeholder="Enter Department" required value={department} onChange={(e)=>{
                setDepartment(e.target.value)
              }}
            />
          </div>

          <div className="input-group">
            <label>Course</label>
            <input
              type="text"
              placeholder="Enter Selected Course" required value={course} onChange={(e)=>{
                  setCourse(e.target.value)
              }}

            />
          </div>

          <button type="submit" className="submit-btn">
            Add Details
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
