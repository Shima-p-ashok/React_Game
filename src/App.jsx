import { Route, Routes } from 'react-router-dom'
import './App.css'
import Game from './Pages/Game'
import Header from './Components/Header'
import PageFooter from './Components/PageFooter'
import LandingPage from './Pages/LandingPage'

function App() {

  return (
    <>
    <Header/>
     <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route path='/game' element={<Game/>} />

     </Routes>
     <PageFooter/>
    </>
  )
}

export default App
