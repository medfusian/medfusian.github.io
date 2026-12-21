import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LiveSystems } from './components/LiveSystems'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { ToastProvider } from './components/ui/Toast'

export default function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-ink text-zinc-50">
        <Navbar />
        <main>
          <Hero />
          <LiveSystems />
          <Projects />
          <Services />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  )
}
