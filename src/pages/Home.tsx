import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { BenefitsStrip } from '../components/BenefitsStrip';
import { BrandIntro } from '../components/BrandIntro';
import { SectionTitle } from '../components/SectionTitle';
import { CategoryGrid } from '../components/CategoryGrid';
import { GenerationGuide } from '../components/GenerationGuide';
import { ProductGrid } from '../components/ProductGrid';
import { ProductSpotlight } from '../components/ProductSpotlight';
import { HowItWorks } from '../components/HowItWorks';
import { Reviews } from '../components/Reviews';
import { Gallery } from '../components/Gallery';
import { Faq } from '../components/Faq';
import { PromoBanner } from '../components/PromoBanner';
import { sortedCategories } from '../data/categories';
import { featuredProducts } from '../data/products';
import { useSeo } from '../hooks/useSeo';

export default function Home() {
  useSeo({
    title: 'VANWERX | Volkswagen Transporter Accessories',
    description:
      'Practical accessories for the VW Transporter T4, T5 and T6: speaker pods, phone holders, dashboard, headrest and interior upgrades. Every product links to its own Etsy listing for secure checkout.',
  });

  return (
    <>
      <Hero scrollTargetId="categories" />
      <BenefitsStrip />
      <BrandIntro />

      <section className="section" id="categories" aria-labelledby="cat-title">
        <div className="container">
          <SectionTitle variant="center" id="cat-title">Shop by Category</SectionTitle>
          <CategoryGrid categories={sortedCategories.filter((c) => c.showOnHome)} />
        </div>
      </section>

      <GenerationGuide />

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head">
            <SectionTitle id="featured-title">Featured Products</SectionTitle>
            <Link to="/shop" className="link-arrow">
              View all products <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      <ProductSpotlight />
      <HowItWorks />
      <Reviews />
      <Gallery />
      <Faq />
      <PromoBanner />
    </>
  );
}
