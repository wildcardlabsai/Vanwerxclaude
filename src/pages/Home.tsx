import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { BenefitsStrip } from '../components/BenefitsStrip';
import { SectionTitle } from '../components/SectionTitle';
import { CategoryGrid } from '../components/CategoryGrid';
import { VehicleBanner } from '../components/VehicleBanner';
import { ProductGrid } from '../components/ProductGrid';
import { PromoBanner } from '../components/PromoBanner';
import { sortedCategories } from '../data/categories';
import { featuredProducts } from '../data/products';
import { useSeo } from '../hooks/useSeo';

export default function Home() {
  useSeo({
    title: 'VANWERX | Volkswagen Transporter Accessories',
    description:
      'Practical, precision-fit accessories for Volkswagen Transporter owners: speaker pods, phone holders, dashboard and interior upgrades. Buy securely through our Etsy store.',
  });

  return (
    <>
      <Hero scrollTargetId="categories" />
      <BenefitsStrip />

      <section className="section" id="categories" aria-labelledby="cat-title">
        <div className="container">
          <SectionTitle variant="center" id="cat-title">Shop by Category</SectionTitle>
          <CategoryGrid categories={sortedCategories.filter((c) => c.showOnHome)} />
        </div>
      </section>

      <VehicleBanner />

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

      <PromoBanner />
    </>
  );
}
