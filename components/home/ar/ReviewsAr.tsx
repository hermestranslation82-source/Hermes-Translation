import { homeAr } from '@/data/home-ar';
import { SectionTitle } from '../ServicesGrid';

export function ReviewsAr() {
  const { reviews, googleBusinessUrl, googleRating } = homeAr;
  return (
    <section className="section-pad bg-white">
      <div className="container-padded">
        <SectionTitle locale="ar" title={{ ar: 'تقييمات عملائنا على Google', en: '' }} />
        {reviews.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <blockquote key={review.name} className="card p-6">
                <p className="leading-7 text-zinc-700">{review.text}</p>
                <footer className="mt-4 font-black">{review.name}</footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <p className="leading-7 text-zinc-700">
            <span className="block text-3xl font-black text-zinc-900">{googleRating.score} من 5</span>
            من {googleRating.count} تقييم لفرع مصر الجديدة على Google ({googleRating.asOf})
          </p>
        )}
        {googleBusinessUrl ? (
          <a href={googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-bold text-brand-red underline underline-offset-4">
            شوف كل التقييمات على Google
          </a>
        ) : (
          <p className="mt-4 text-zinc-700">[رابط Google Business]</p>
        )}
      </div>
    </section>
  );
}
