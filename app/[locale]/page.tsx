import { BlogPreview } from '@/components/home/BlogPreview';
import { CTASection } from '@/components/home/CTASection';
import { EmbassyQuickLinks } from '@/components/home/EmbassyQuickLinks';
import { HeroSection } from '@/components/home/HeroSection';
import { ProcessSteps } from '@/components/home/ProcessSteps';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { SocialProofCounter } from '@/components/home/SocialProofCounter';
import { Testimonials } from '@/components/home/Testimonials';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { AccreditationAr } from '@/components/home/ar/AccreditationAr';
import { BranchesAr } from '@/components/home/ar/BranchesAr';
import { HeroAr } from '@/components/home/ar/HeroAr';
import { PricingAr } from '@/components/home/ar/PricingAr';
import { ReviewsAr } from '@/components/home/ar/ReviewsAr';
import type { Locale } from '@/data/site';
import { createMetadata } from '@/lib/seo';
import { getServices, getEmbassies, getProcessSteps } from '@/lib/cms';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return createMetadata({ 
    locale, 
    path: '/', 
    title: locale === 'ar' ? 'مكتب ترجمة معتمد في القاهرة والجيزة' : 'Hermes Certified Translations in Egypt',
    description: locale === 'ar' ? 'بتدور على مكاتب ترجمة معتمدة في القاهرة والجيزة؟ هيرميس مكتب ترجمة معتمد للسفارات والجهات الحكومية. ابعت ورقك على واتساب واعرف السعر وميعاد التسليم.' : 'Certified translation for embassies, government bodies, visas, and scholarships in Egypt.'
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const [servicesList, embassiesList, stepsList] = await Promise.all([
    getServices(),
    getEmbassies(),
    getProcessSteps()
  ]);

  if (locale === 'ar') {
    return (
      <>
        <HeroAr />
        <SocialProofCounter locale={locale} />
        <AccreditationAr />
        <PricingAr />
        <ServicesGrid locale={locale} servicesList={servicesList} />
        <WhyChooseUs locale={locale} />
        <EmbassyQuickLinks locale={locale} embassiesList={embassiesList} />
        <ProcessSteps locale={locale} stepsList={stepsList} />
        <ReviewsAr />
        <BranchesAr />
        <BlogPreview locale={locale} />
        <CTASection locale={locale} />
      </>
    );
  }

  return (
    <>
      <HeroSection locale={locale} />
      <SocialProofCounter locale={locale} />
      <ServicesGrid locale={locale} servicesList={servicesList} />
      <WhyChooseUs locale={locale} />
      <EmbassyQuickLinks locale={locale} embassiesList={embassiesList} />
      <ProcessSteps locale={locale} stepsList={stepsList} />
      <Testimonials locale={locale} />
      <BlogPreview locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
