import Header from "@/components/header"
import Hero from "@/components/hero"
import ProblemSolution from "@/components/problem-solution"
import WhyChoose from "@/components/why-choose"
import Offers from "@/components/offers"
import BeforeAfter from "@/components/before-after"
import Testimonials from "@/components/testimonials"
import SpaSpace from "@/components/spa-space"
import LeadForm from "@/components/lead-form"
import Footer from "@/components/footer"
import FloatingCTA from "@/components/floating-cta"

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <ProblemSolution />
      <WhyChoose />
      <Offers />
      <BeforeAfter />
      <Testimonials />
      <SpaSpace />
      <LeadForm />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
