import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { MenuSection } from './components/MenuSection'
import { Navbar } from './components/Navbar'
import { Reservation } from './components/Reservation'
import { Reviews } from './components/Reviews'
import { Signature } from './components/Signature'
import { schema } from './data'

function App() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Signature />
        <Gallery />
        <Reviews />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
