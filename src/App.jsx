import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import QuemSomos from './components/QuemSomos/QuemSomos'
import OQueFazemos from './components/OQueFazemos/OQueFazemos'
import OndeAtuamos from './components/OndeAtuamos/OndeAtuamos'
import Projetos from './components/Projetos/Projetos'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <QuemSomos />
          <OQueFazemos />
          <OndeAtuamos />
          <Projetos />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
