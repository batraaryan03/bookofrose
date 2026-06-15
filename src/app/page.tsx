import { HeroSection } from "@/components/HeroSection"
import { CoverReveal } from "@/components/CoverReveal"
import { AboutPreview } from "@/components/AboutPreview"
import { ChapterNav } from "@/components/ChapterNav"
import { FAQSection } from "@/components/FAQSection"
import { DonationSection } from "@/components/DonationSection"
import { FooterSection } from "@/components/FooterSection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <CoverReveal />
      <AboutPreview />
      <ChapterNav />
      <FAQSection />
      <DonationSection />
      <FooterSection />
    </>
  )
}
