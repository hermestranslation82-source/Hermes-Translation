// محتوى الصفحة الرئيسية العربية القابل للتعديل.
// أي قيمة بين [أقواس] معلومة ناقصة لازم تتملى من صاحب المكتب قبل النشر.
import { company } from './site';

export const homeAr = {
  phoneHref: `tel:${company.phone.replace(/\s+/g, '')}`,
  whatsappHref: `https://wa.me/${company.whatsapp}?text=${encodeURIComponent('مرحبا، عايز أعرف سعر ترجمة ورقي وميعاد التسليم')}`,

  accreditation: {
    statement: 'ترجمة معتمدة ومختومة للتقديم للجهات الحكومية والسفارات في مصر',
    // رقم الترخيص أو السجل، بيظهر في الصفحة لما يتكتب هنا
    licenseNumber: null as string | null,
    // مسار صورة المستند داخل public، مثال: '/home/license.webp'
    documentImage: null as string | null
  },

  prices: [
    { name: 'شهادة ميلاد', from: '[السعر]', delivery: '[مدة التسليم]' },
    { name: 'كشف حساب', from: '[السعر]', delivery: '[مدة التسليم]' },
    { name: 'مستند قانوني', from: '[السعر]', delivery: '[مدة التسليم]' }
  ],

  branches: [
    {
      id: 'giza',
      name: 'فرع ميدان الجيزة',
      address: company.branches[0].address.ar,
      hours: 'المكتب يوميًا من 9 الصبح لـ 9 بالليل، وأونلاين 24 ساعة',
      mapParam: 'q=30.0131,31.2089'
    },
    {
      id: 'heliopolis',
      name: 'فرع مصر الجديدة',
      address: company.branches[1].address.ar,
      hours: 'المكتب يوميًا من 9 الصبح لـ 9 بالليل، وأونلاين 24 ساعة',
      mapParam: 'cid=10506160079897675760'
    }
  ],

  // تقييمات حقيقية بس، منقولة من Google Business
  reviews: [] as { name: string; text: string }[],
  googleBusinessUrl: 'https://share.google/hwsSJbYgFmSPAlqp8' as string | null,
  // الأرقام زي ما هي ظاهرة على Google لفرع مصر الجديدة. حدّثها هي والتاريخ مع بعض
  googleRating: { score: '5.0', count: 27, asOf: 'ديسمبر 2026' }
};
