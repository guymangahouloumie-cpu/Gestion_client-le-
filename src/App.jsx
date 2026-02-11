import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Formulaire from './pages/Formulaire.jsx'
import ClientListe from './pages/ClientListe.jsx'
import {
  BrowserRouter as Router,
  Routes,
  Route,} from "react-router-dom";
  import NavBar from './pages/NavBar.jsx'

function App() {

  return (
    <>
      <Router>
        <NavBar />
        <main className="main-content">
          <div className="container-lg">
            <Routes>
              <Route path="/" element={<ClientListe />} />
              <Route path="/ajouter/" element={<Formulaire />} />
              <Route path="/modifier/:id" element={<Formulaire />} />
            </Routes>
          </div>
        </main>
      </Router>
    </>
  )
}

export default App
