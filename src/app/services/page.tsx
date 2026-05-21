"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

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

  <div id="services-details" data-section="services-details">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Pro",
          name: "Strategy Session",
          price: "$999",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/strategy-planning-vision-growth-success-concept_53876-15841.jpg",
        },
        {
          id: "p2",
          brand: "Pro",
          name: "Deep Analytics",
          price: "$1,499",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/economical-research_1098-15688.jpg",
        },
        {
          id: "p3",
          brand: "Pro",
          name: "Custom Integration",
          price: "$2,999",
          rating: 5,
          reviewCount: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160210.jpg",
        },
        {
          id: "p4",
          brand: "Pro",
          name: "Full Scaling",
          price: "$5,000",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/innovation-development-rocket-graphic-concept_53876-120019.jpg",
        },
        {
          id: "p5",
          brand: "Pro",
          name: "Tech Audit",
          price: "$799",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-security-network-protection-concept_23-2151998482.jpg",
        },
        {
          id: "p6",
          brand: "Pro",
          name: "Market Review",
          price: "$1,299",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/financial-concept-with-icon-wooden-cubes-calculator-turquoise-table-flat-lay_176474-9441.jpg",
        },
      ]}
      title="Service Catalog"
      description="Premium service packages tailored for your growth."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Services Pricing"
      description="Transparent pricing for all service tiers."
      plans={[
        {
          id: "s-pr1",
          name: "Starter",
          price: "$299",
          buttons: [
            {
              text: "Buy",
              href: "/contact",
            },
          ],
          features: [
            "Basic Review",
          ],
        },
        {
          id: "s-pr2",
          name: "Pro",
          price: "$799",
          buttons: [
            {
              text: "Buy",
              href: "/contact",
            },
          ],
          features: [
            "Full Audit",
            "Market Research",
          ],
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
