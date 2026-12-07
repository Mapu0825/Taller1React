
import { Header } from './features/landing/components/Header'
import { Main } from './features/landing/components/Main'
import { Footer } from './features/landing/components/Footer'
import { HashRouter, Routes, Route } from 'react-router-dom'

import { Login } from './features/auth/components/Login'
import { Recuperar } from './features/auth/components/Recuperar'
import Profile from './features/landing/components/Props'
import { CrearCuenta } from './features/auth/components/CrearCuenta'
import { Rickandmorty } from './features/landing/components/Rickandmorty'

function App() {
  return (
    <HashRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/CrearCuenta" element={<CrearCuenta />} />
        <Route path="/recuperar" element={<Recuperar />} />
        <Route path="/Props" element={<Profile />} />
        <Route path="/Rickandmorty" element={<Rickandmorty />} />
      </Routes>

      <Footer />
    </HashRouter>
  )
}

export default App
