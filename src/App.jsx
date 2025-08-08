import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from '../components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar component */}
      <Navbar />
      
      {/* Main content area */}
      <main className="container mx-auto px-4 py-8">
        
      </main>
    </div>
  )
}

export default App
