import { homeAr } from '@/data/home-ar';
import { SectionTitle } from '../ServicesGrid';

export function PricingAr() {
  if (homeAr.prices.length === 0) return null;
  return (
    <section className="section-pad bg-[#FAF8F8]">
      <div className="container-padded">
        <SectionTitle locale="ar" title={{ ar: 'أسعار الترجمة ومدة التسليم', en: '' }} />
        <ul className="grid gap-5 md:grid-cols-3">
          {homeAr.prices.map((item) => (
            <li key={item.name} className="card p-6">
              <h3 className="text-xl font-black text-zinc-900">{item.name}</h3>
              <p className="mt-3 text-2xl font-black text-brand-red">من {item.from} جنيه</p>
              <p className="mt-2 text-zinc-700">التسليم: {item.delivery}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-7 text-zinc-700">
          السعر النهائي حسب عدد الصفحات واللغة.{' '}
          <a href={homeAr.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-red underline underline-offset-4">
            ابعت ورقك على واتساب
          </a>{' '}
          ونقولك السعر بالظبط.
        </p>
      </div>
    </section>
  );
}
