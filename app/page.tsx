import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { ProductsSection } from "@/components/products-section"
import { ReservationSection } from "@/components/reservation-section"
import { CommunitySection } from "@/components/community-section"
import { EventsSection } from "@/components/events-section"
import { WhySection } from "@/components/why-section"
import { StoreInfoSection } from "@/components/store-info-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <ProductsSection />
        <ReservationSection />
        <CommunitySection />
        <EventsSection />
        <WhySection />
        <StoreInfoSection />
      </main>
      <Footer />
    </div>
  )
}
