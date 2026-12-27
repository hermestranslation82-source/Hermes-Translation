import { Clock, MapPin } from 'lucide-react';
import { homeAr } from '@/data/home-ar';
import { SectionTitle } from '../ServicesGrid';
import { LazyMap } from './LazyMap';

export function BranchesAr() {
  return (
    <section className="section-pad bg-[#FAF8F8]">
      <div className="container-padded">
        <SectionTitle locale="ar" title={{ ar: 'فروعنا في الجيزة ومصر الجديدة', en: '' }} />
        <div className="grid gap-6 md:grid-cols-2">
          {homeAr.branches.map((branch) => {
            const q = encodeURIComponent(branch.mapQuery);
            return (
              <div key={branch.id} className="card overflow-hidden">
                <LazyMap title={`خريطة ${branch.name}`} src={`https://maps.google.com/maps?q=${q}&hl=ar&z=15&output=embed`} />
                <div className="space-y-3 p-6 text-zinc-700">
                  <h3 className="text-xl font-black text-zinc-900">{branch.name}</h3>
                  <p className="flex items-start gap-2 leading-7">
                    <MapPin size={18} className="mt-1 shrink-0 text-brand-red" aria-hidden />
                    {branch.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={18} className="shrink-0 text-brand-red" aria-hidden />
                    مواعيد العمل: {branch.hours}
                  </p>
                  <a href={`https://maps.google.com/?q=${q}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-brand-red underline underline-offset-4">
                    افتح الاتجاهات على الخريطة
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
