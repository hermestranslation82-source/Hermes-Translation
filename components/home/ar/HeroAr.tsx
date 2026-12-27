import Image from 'next/image';
import { Award, BadgeCheck, MessageCircle, Phone, Timer } from 'lucide-react';
import { homeAr } from '@/data/home-ar';

const badges = [
  { icon: BadgeCheck, text: 'مترجم معتمد' },
  { icon: Award, text: 'اعتماد من الجهات الحكومية' },
  { icon: Timer, text: 'تسليم خلال 24 ساعة' }
];

// Server component without entrance animation, so the H1 paints before any JS loads (LCP).
export function HeroAr() {
  return (
    <section className="hero-pattern brand-gradient text-white">
      <div className="container-padded grid items-center gap-12 py-8 md:py-20 lg:min-h-[640px] lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="max-w-4xl font-cairo text-3xl font-black leading-snug md:text-5xl md:leading-snug">
            مكتب ترجمة معتمد في مصر للسفارات والجهات الحكومية
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90 md:mt-6">
            ابعت صورة ورقك على واتساب واعرف السعر وميعاد التسليم
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
            <a
              href={homeAr.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 text-lg font-extrabold text-zinc-950 shadow-lg hover:brightness-95 sm:px-8"
            >
              <MessageCircle size={22} aria-hidden />
              واتساب
            </a>
            <a
              href={homeAr.phoneHref}
              className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-white px-4 text-lg font-extrabold text-brand-red shadow-lg hover:bg-brand-gold sm:px-8"
            >
              <Phone size={20} aria-hidden />
              اتصل بنا
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-white/90">
            {badges.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="text-brand-gold" size={18} aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/20 lg:block">
          <Image src="/home/office.webp" alt="مكتب هيرميس للترجمة المعتمدة" fill sizes="(min-width: 1024px) 500px, 1px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
