import React, {  } from 'react'
import Header from './components/Header';
import AdmissionDashboard from './pages/AdmissionDashboard';
import './App.css'

function App() {
  return (
      <div className="w-full max-w-[1280px] mx-auto p-4 bg-slate-100">
        <Header/>
        <AdmissionDashboard/>
      </div>
  )
}

export default App
