import Image from 'next/image';
import { homeAr } from '@/data/home-ar';
import { SectionTitle } from '../ServicesGrid';

export function AccreditationAr() {
  const { authority, licenseNumber, documentImage } = homeAr.accreditation;
  return (
    <section className="section-pad bg-white">
      <div className="container-padded">
        <SectionTitle locale="ar" title={{ ar: 'اعتمادنا', en: '' }} />
        <div className="grid items-center gap-8 md:grid-cols-2">
          <dl className="divide-y divide-zinc-200 border-y border-zinc-200">
            <div className="py-5">
              <dt className="text-sm text-zinc-600">جهة الاعتماد</dt>
              <dd className="mt-1 text-xl font-black text-zinc-900">{authority}</dd>
            </div>
            <div className="py-5">
              <dt className="text-sm text-zinc-600">رقم الترخيص/السجل</dt>
              <dd className="mt-1 text-xl font-black text-zinc-900">{licenseNumber}</dd>
            </div>
          </dl>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-zinc-200 bg-[#FAF8F8]">
            {documentImage ? (
              <Image src={documentImage} alt={`مستند الاعتماد: ${authority}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            ) : (
              <p className="grid h-full place-items-center text-zinc-600">[صورة المستند]</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
