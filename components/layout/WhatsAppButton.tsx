'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import type { Locale } from '@/data/site';

// WhatsApp conversion is tracked globally by ConversionTracker (wa.me link click)
export function WhatsAppButton({ locale, whatsappNumber }: { locale: Locale; whatsappNumber?: string }) {
  // On mobile, the Arabic homepage gets a labelled full-width button instead of the icon
  const wideOnMobile = usePathname() === '/ar';
  const text = encodeURIComponent(locale === 'ar' ? 'مرحبا، أريد الاستفسار عن خدمات الترجمة' : 'Hello, I would like to ask about certified translation services');
  const number = (whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201501591531').replace(/[^\d]/g, '');

  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`no-print fixed z-50 flex h-14 items-center justify-center gap-2 bg-[#25D366] shadow-lg transition ${
        wideOnMobile
          ? 'inset-x-4 bottom-3 rounded-md text-lg font-extrabold text-zinc-950 md:inset-x-auto md:bottom-5 md:left-5 md:w-14 md:rounded-full md:text-white md:hover:scale-105'
          : `bottom-5 w-14 rounded-full text-white hover:scale-105 ${locale === 'ar' ? 'left-5' : 'right-5'}`
      }`}
      aria-label={wideOnMobile ? 'ابعت ورقك على واتساب' : 'WhatsApp'}
    >
      <MessageCircle size={26} aria-hidden />
      {wideOnMobile && <span className="md:hidden">ابعت ورقك على واتساب</span>}
    </a>
  );
}
