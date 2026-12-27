// محتوى الصفحة الرئيسية العربية القابل للتعديل.
// أي قيمة بين [أقواس] معلومة ناقصة لازم تتملى من صاحب المكتب قبل النشر.
import { company } from './site';

export const homeAr = {
  phoneHref: `tel:${company.phone.replace(/\s+/g, '')}`,
  whatsappHref: `https://wa.me/${company.whatsapp}?text=${encodeURIComponent('مرحبا، عايز أعرف سعر ترجمة ورقي وميعاد التسليم')}`,

  accreditation: {
    authority: '[جهة الاعتماد]',
    licenseNumber: '[رقم الترخيص/السجل]',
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
      hours: '[المواعيد]',
      mapQuery: '30.0131,31.2089'
    },
    {
      id: 'heliopolis',
      name: 'فرع مصر الجديدة',
      address: company.branches[1].address.ar,
      hours: '[المواعيد]',
      mapQuery: 'عمارات العبور، صلاح سالم، مصر الجديدة، القاهرة'
    }
  ],

  // تقييمات حقيقية بس، منقولة من Google Business
  reviews: [] as { name: string; text: string }[],
  googleBusinessUrl: null as string | null
};
