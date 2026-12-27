import Image from 'next/image';
import { homeAr } from '@/data/home-ar';
import { SectionTitle } from '../ServicesGrid';

export function AccreditationAr() {
  const { statement, licenseNumber, documentImage } = homeAr.accreditation;
  return (
    <section className="section-pad bg-white">
      <div className="container-padded">
        <SectionTitle locale="ar" title={{ ar: 'اعتمادنا', en: '' }} />
        <div className={documentImage ? 'grid items-center gap-8 md:grid-cols-2' : ''}>
          <div>
            <p className="max-w-2xl text-xl font-black leading-9 text-zinc-900">{statement}</p>
            {licenseNumber && <p className="mt-4 text-zinc-700">رقم الترخيص/السجل: {licenseNumber}</p>}
          </div>
          {documentImage && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-zinc-200 bg-[#FAF8F8]">
              <Image src={documentImage} alt="مستند الاعتماد" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
