import { Header } from "./components/header"
import { Hero } from "./components/hero"
import { WelcomeScreen } from "./components/welcome-screen"
import { TrainingCards } from "./components/training-cards"
import { ScrollRail } from "./components/scroll-rail"
import { ParallaxEffects } from "./components/parallax-effects"
import { About } from "./components/about"
import { Projects } from "./components/projects"
import { Partners } from "./components/partners"
import { Footer } from "./components/footer"
import { LanguageProvider } from "./hooks/use-language"
import { ScrollEffects } from "./components/scroll-effects"
import { CustomCursor } from "./components/custom-cursor"

export function HomePage() {
  return (
    <LanguageProvider>
      <div className="site-reveal">
        <main className="site-content min-h-screen bg-background">
          <ScrollEffects />
          <ParallaxEffects />
          <CustomCursor />
          <ScrollRail />
          <WelcomeScreen />
          <Header />
          <Hero />
          <TrainingCards />
          <About />
          <Projects />
          <Partners />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}
