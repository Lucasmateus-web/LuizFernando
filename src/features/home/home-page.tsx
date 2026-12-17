import { MotionRoot } from "@/shared/motion/motion-root"
import { About } from "./components/about"
import { Contact } from "./components/contact"
import { Footer } from "./components/footer"
import { Header } from "./components/header"
import { Hero } from "./components/hero"
import { Partners } from "./components/partners"
import { Projects } from "./components/projects"
import { Trainings } from "./components/trainings"
import { LanguageProvider } from "./hooks/use-language"
import { SkipLink } from "./components/skip-link"

export function HomePage() {
  return (
    <LanguageProvider>
      <SkipLink />
      <MotionRoot />
      <Header />
      <main id="conteudo">
        <Hero />
        <Trainings />
        <About />
        <Projects />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
