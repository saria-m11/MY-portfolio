import './App.css'
import {  Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NavBar from './components/NavBar/NavBar'
import ProjectDetails from './pages/ProjectDetails'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className='dark:bg-[#1B2431] dark:dark'>
      <NavBar />
      <Routes >
        <Route path='/' element= {<Home /> }/>
        <Route path='/project/:id' element= {<ProjectDetails /> }/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App


