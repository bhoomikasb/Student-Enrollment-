import React from 'react'
import Nav from  './components/Nav/Nav'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import AddStudent from './pages/AddStudent'
import ViewStudent from './pages/ViewStudent'
import Home from './pages/Home'
import UpdateStudent from './pages/UpdateStudent'
const App = () => {
  return (
   <>
    <Router>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/add/' element={<AddStudent/>}/>
        <Route path='/view/' element={<ViewStudent/>}/>
        <Route path='/update/:id/' element={<UpdateStudent/>}/>
      </Routes>
    </Router>

   </>
  )
}

export default App