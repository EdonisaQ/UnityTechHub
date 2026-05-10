import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import AboutUs from './pages/AboutUs'
import Trainings from './pages/Trainings'
import OurTeam from './pages/OurTeam'
import Contact from './pages/Contact'
function App ()
{
  return (
    <Layout>
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/aboutus" element={ <AboutUs /> } />
        <Route path="/trainings" element={ <Trainings /> } />
        <Route path="/ourteam" element={ <OurTeam /> } />
        <Route path="/contact" element={ <Contact /> } />
        <Route path="*" element={ <NotFound /> } />
      </Routes>
    </Layout>
  )
}

export default App
