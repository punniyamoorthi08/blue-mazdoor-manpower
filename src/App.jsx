import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ApplicationForm from "./component/ApplicationForm";
import CandidateList from "./component/CandidateList";


import './App.css'

function App() {

  return (
    
     <Router>
      <Routes>
        <Route path="/" element={<ApplicationForm />} />
        <Route path="/candidates" element={<CandidateList />} />
      </Routes>
    </Router>
   
 
  )
}

export default App
