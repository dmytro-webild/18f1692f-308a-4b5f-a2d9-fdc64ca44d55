"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="aurora"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="BusinessPro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Excellence in Every Detail"
      description="We empower businesses to reach their full potential through strategic planning and innovative solutions."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/businessman-with-table-office_23-2147656772.jpg",
          alt: "business portrait man",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-businessman-with-tie_1098-2867.jpg",
          alt: "business portrait woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/waist-up-confident-businessman-office_329181-19349.jpg",
          alt: "business portrait man",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",
          alt: "business portrait woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/caucasian-man-blazer-sitting-desk-office-with-laptop-looking-camera_1098-20318.jpg",
          alt: "Caucasian man in blazer sitting at desk in office",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "/contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Strategic Growth",
        },
        {
          type: "text",
          text: "Operational Excellence",
        },
        {
          type: "text",
          text: "Digital Innovation",
        },
        {
          type: "text",
          text: "Market Expansion",
        },
        {
          type: "text",
          text: "Leadership Consulting",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Core Services"
      description="Our comprehensive suite of services ensures all your business requirements are met with precision and excellence."
      accordionItems={[
        {
          id: "a1",
          title: "Strategic Planning",
          content: "Comprehensive analysis to drive long-term business success.",
        },
        {
          id: "a2",
          title: "Digital Transformation",
          content: "Modernizing workflows with latest technologies.",
        },
        {
          id: "a3",
          title: "Market Expansion",
          content: "Scaling your brand to new markets efficiently.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/modern-home-office-workspace-with-desk-chair-laptop_23-2152003810.jpg"
      imageAlt="modern technology office"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Growth Plans"
      description="Flexible pricing models to scale your vision."
      plans={[
        {
          id: "pr1",
          name: "Basic",
          price: "$499",
          buttons: [
            {
              text: "Select",
              href: "/contact",
            },
          ],
          features: [
            "Consultation",
            "Baseline Audit",
          ],
        },
        {
          id: "pr2",
          name: "Professional",
          price: "$999",
          buttons: [
            {
              text: "Select",
              href: "/contact",
            },
          ],
          features: [
            "Full Strategy",
            "Team Support",
            "Analytics",
          ],
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      title="Frequently Asked Questions"
      description="Everything you need to know about our services."
      faqs={[
        {
          id: "f1",
          title: "How do we start?",
          content: "Simply fill out our contact form.",
        },
        {
          id: "f2",
          title: "Can I upgrade my plan?",
          content: "Yes, we offer flexible scaling options.",
        },
      ]}
      faqsAnimation="slide-up"
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Client Success"
      description="Hear from our partners."
      testimonials={[
        {
          id: "ts1",
          name: "John",
          role: "Founder",
          company: "TechCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-smiling-businessman-office_1163-5471.jpg",
        },
        {
          id: "ts2",
          name: "Sarah",
          role: "CEO",
          company: "Innovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-leader-gesturing-empty-desk_1262-5622.jpg",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="BusinessPro"
      copyrightText="© 2025 | All Rights Reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
