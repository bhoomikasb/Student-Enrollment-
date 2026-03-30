import React,{useState,useEffect,} from 'react'
import "../styles/UpdateStudent.css"
import { useParams } from 'react-router-dom';
import axios, { Axios } from 'axios';
import { useNavigate } from 'react-router-dom';
const UpdateStudent = () => {
    const [name, setName] = useState("");
      const [department, setDepartment] = useState("");
      const [email, setEmail] = useState("");
      const [course, setCourse] = useState("");
      let {id}=useParams()
      const Navigate=useNavigate()
      useEffect(()=>{
        axios.patch(`http://127.0.0.1:8000/api/updateStudent/${id}/`)
        .then((x)=>{
            setName(x.data.name)
            setEmail(x.data.email)
            setDepartment(x.data.department)
            setCourse(x.data.course)
            console.log(x.data);
            
        })
        .catch(err=>console.log(err))

      },[])
      function handleupdate(e){
        e.preventDefault()
        let newdata ={name,email,department,course}
        axios.put(`http://127.0.0.1:8000/api/updateStudent/${id}/`,newdata)
        .then((x)=>{
            Navigate('/view')
        },[])
        .catch(err=>console.log(err))


      }
  return (
    <div className="container">
      <div className="form-card">
        <h2>Update Student</h2>

        <form onSubmit={handleupdate}>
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
            Update
          </button>
        </form>
       
      </div>
    </div>
  )
}

export default UpdateStudent