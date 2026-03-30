import React,{useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import "../styles/ViewStudent.css"
import { useParams } from 'react-router-dom'
import axios from 'axios'
const ViewStudent = () => {
  const [users,setUsers]=useState([])
  let {id} = useParams()
  function fetchData(){
    axios.get("http://127.0.0.1:8000/api/viewStudent/")
    .then((x)=>{
      setUsers(x.data)
    })
    .catch(err=>console.log(err))
  }
  useEffect(()=>{
    fetchData()
  },[])
  const navigate=useNavigate()
  function handleupdate(id){
    navigate(`/update/${id}/`)
  }
  function handledelete(id){
  axios.delete(`http://127.0.0.1:8000/api/deleteStudent/${id}/`)
  .then(()=>{fetchData()})
  .catch(err=>console.log(err))
  }
return (
  <div className="student-container">
    <h1 className="student-title">Students Record</h1>

    {users.map((x, index) => (
      <div key={index} className="student-card">
        <h3>Name: {x.name}</h3>
        <h3>Email: {x.email}</h3>
        <h3>Department: {x.department}</h3>
        <h3>Course: {x.course}</h3>
        <button onClick={()=>{
          handleupdate(x.id)
        }}>Edit</button>
        <button onClick={()=>{
          handledelete(x.id)
        }}>Delete</button>
      </div>
    ))}
  </div>
);


}

export default ViewStudent