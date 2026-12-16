import { imageConfig } from '@/config/images.config';
import { biography } from './biography';

/** Hand-written English and Turkish site copy. Other languages are derived from `en` via i18n dictionaries. */
export const copy = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      treatments: 'Treatments',
      tourism: 'Dental Tourism',
      clinic: 'Our Clinic',
      journey: 'Patient Journey',
      blog: 'Blog',
      contact: 'Contact',
    },
    actions: {
      request: 'Request information',
      explore: 'Explore treatments',
      learn: 'Learn more',
      clinic: 'Explore the clinic',
      directions: 'Get directions',
      whatsapp: 'Continue on WhatsApp',
      call: 'Call Elif Rayman',
      email: 'Send an email',
    },
    hero: {
      eyebrow: 'Personalized dental care',
      text: 'Discover a thoughtful approach to dental care and explore your treatment journey in Türkiye with Elif Rayman.',
      note: 'For patients in İstanbul and around the world.',
    },
    strip: [
      'Personalized treatment planning',
      'International patient communication',
      'Clear, educational guidance',
      'Care that begins with listening',
    ],
    about: {
      eyebrow: 'Meet Elif Rayman',
      title: biography.en.title,
      text: biography.en.preview,
      philosophy: biography.en.philosophy,
      link: 'Read the full biography',
    },
    treatments: {
      eyebrow: 'Treatment information',
      title: 'Understand your options.',
      text: 'Explore clear, considered information about dental treatments. Suitability is always determined through an appropriate clinical assessment.',
      list: [
        {
          id: 'smile-design',
          title: 'Smile design',
          body: 'A considered conversation about the appearance and function of your smile.',
          image: imageConfig.smileDesign,
        },
        {
          id: 'dental-implants',
          title: 'Dental implants',
          body: 'Educational information about replacing missing teeth and planning care.',
          image: imageConfig.implants,
        },
        {
          id: 'veneers',
          title: 'Veneers',
          body: 'Learn about laminate veneers, their considerations and the planning process.',
          image: imageConfig.smileDesign,
        },
        {
          id: 'preventive-care',
          title: 'Preventive care',
          body: 'Everyday oral health guidance and preparation for dental visits.',
          image: imageConfig.generalDentistry,
        },
      ],
    },
    approach: {
      eyebrow: 'The clinical approach',
      title: 'Care begins with understanding you.',
      text: 'Good care is personal. It starts with listening, an individual assessment and a clear explanation of the options available to you.',
      points: [
        'Individual assessment',
        'Patient-centred communication',
        'Thoughtful treatment planning',
      ],
    },
    tourism: {
      eyebrow: 'International patients',
      title: 'Your dental journey to Türkiye.',
      text: 'From the first enquiry to follow-up communication, understand the steps involved in considering dental care in İstanbul.',
      items: [
        {
          n: '01',
          title: 'Get in touch',
          body: 'Share your general enquiry and the kind of information you are looking for.',
        },
        {
          n: '02',
          title: 'Discuss your options',
          body: 'Preliminary conversations help clarify the next appropriate clinical step.',
        },
        {
          n: '03',
          title: 'Plan your visit',
          body: 'Travel and appointment planning is shaped around your clinical needs.',
        },
      ],
    },
    journey: {
      eyebrow: 'Patient journey',
      title: 'A clear path, one step at a time.',
      text: 'Remote conversations can help you prepare, but they do not replace an appropriate clinical examination.',
      steps: [
        { n: '01', title: 'Initial enquiry', body: 'Start with WhatsApp, phone or email.' },
        { n: '02', title: 'Information exchange', body: 'Discuss your questions and priorities.' },
        {
          n: '03',
          title: 'Clinical assessment',
          body: 'Your care plan is considered after examination.',
        },
        {
          n: '04',
          title: 'Treatment visit',
          body: 'Appointments are coordinated around the agreed plan.',
        },
      ],
    },
    clinic: {
      eyebrow: 'The clinical environment',
      title: 'Discover Vividenta Dental İstanbul.',
      text: 'Elif Rayman’s professional website introduces Vividenta Dental Clinic in Suadiye as the relevant clinical environment. The personal brand and clinic identity remain distinct.',
      location: 'Suadiye, İstanbul — Türkiye',
      address: 'Suadiye Mahallesi, Bağdat Caddesi 404, Kadıköy / İstanbul',
      verified:
        'Clinic information supplied for development; operational details should be confirmed before publication.',
    },
    education: {
      eyebrow: 'Patient education',
      title: 'Understanding your smile.',
      text: 'Clear information can make a dental appointment feel more approachable. Explore practical oral health guidance and prepare better questions for your consultation.',
      link: 'Read patient information',
    },
    support: {
      eyebrow: 'International patient support',
      title: 'Thoughtful guidance before you travel.',
      text: 'Learn what information may be useful, how preliminary planning works and what to consider when arranging a visit to Türkiye.',
      items: [
        'Start with a general enquiry',
        'Keep travel planning flexible until assessment',
        'Ask questions about your appointment plan',
        'Discuss follow-up communication',
      ],
    },
    faq: {
      eyebrow: 'Questions, answered',
      title: 'A little more clarity.',
      items: [
        {
          q: 'Can I discuss treatment before travelling?',
          a: 'Yes. You can begin with a general enquiry. Any treatment plan must be confirmed after an appropriate clinical examination.',
        },
        {
          q: 'Where is Vividenta Dental Clinic?',
          a: 'Vividenta Dental Clinic is located in Suadiye, Kadıköy, İstanbul. Please use the clinic page for the supplied address and directions link.',
        },
        {
          q: 'How do I contact Elif Rayman?',
          a: 'Use WhatsApp, phone or email. WhatsApp is the primary international enquiry channel configured for this website.',
        },
        {
          q: 'Are travel and accommodation arrangements guaranteed?',
          a: 'No. Any travel or accommodation support should be confirmed for your individual situation before you book.',
        },
      ],
    },
    cta: {
      eyebrow: 'Start a conversation',
      title: "Let's talk about your smile.",
      text: 'Ask a general question about dental care, treatment information or an international patient enquiry.',
    },
    footer: {
      location: 'Istanbul, Türkiye',
      intro: 'Dentistry & Dental Tourism',
      explore: 'Explore',
      resources: 'Resources',
      contact: 'Contact',
      legal: 'Legal',
      rights: 'All rights reserved.',
      disclaimer:
        'Educational information only. It does not replace a clinical examination or professional medical advice.',
    },
  },
  tr: {
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkımda',
      treatments: 'Tedaviler',
      tourism: 'Sağlık Turizmi',
      clinic: 'Klinik',
      journey: 'Hasta Yolculuğu',
      blog: 'Blog',
      contact: 'İletişim',
    },
    actions: {
      request: 'Bilgi talep edin',
      explore: 'Tedavileri keşfedin',
      learn: 'İncele',
      clinic: 'Kliniği keşfedin',
      directions: 'Yol tarifi al',
      whatsapp: "WhatsApp'tan devam edin",
      call: 'Elif Rayman’ı arayın',
      email: 'E-posta gönderin',
    },
    hero: {
      eyebrow: 'Kişiye özel diş hekimliği',
      text: 'Diş Hekimi Elif Rayman ile Türkiye’de diş tedavisine ve kişiselleştirilmiş hasta yolculuğuna dair bilgi edinin.',
      note: 'İstanbul ve dünyanın her yerindeki hastalar için.',
    },
    strip: [
      'Kişiye özel tedavi planlaması',
      'Uluslararası hasta iletişimi',
      'Açık ve eğitici bilgiler',
      'Dinleyerek başlayan bakım',
    ],
    about: {
      eyebrow: 'Elif Rayman ile tanışın',
      title: biography.tr.title,
      text: biography.tr.preview,
      philosophy: biography.tr.philosophy,
      link: 'Biyografiyi inceleyin',
    },
    treatments: {
      eyebrow: 'Tedavi bilgileri',
      title: 'Seçeneklerinizi anlayın.',
      text: 'Diş tedavileri hakkında açık ve düşünülmüş bilgiler edinin. Uygunluk her zaman klinik değerlendirme sonucunda belirlenir.',
      list: [
        {
          id: 'smile-design',
          title: 'Gülüş tasarımı',
          body: 'Gülüşünüzün görünümü ve işlevi hakkında kişiye özel bir değerlendirme.',
          image: imageConfig.smileDesign,
        },
        {
          id: 'dental-implants',
          title: 'Diş implantları',
          body: 'Eksik dişlerin yerine konması ve bakım planlaması hakkında bilgiler.',
          image: imageConfig.implants,
        },
        {
          id: 'veneers',
          title: 'Lamina veneer',
          body: 'Lamina veneer, değerlendirme koşulları ve planlama süreci hakkında bilgi.',
          image: imageConfig.smileDesign,
        },
        {
          id: 'preventive-care',
          title: 'Koruyucu bakım',
          body: 'Günlük ağız bakımı ve diş hekimi ziyaretlerine hazırlık önerileri.',
          image: imageConfig.generalDentistry,
        },
      ],
    },
    approach: {
      eyebrow: 'Klinik yaklaşım',
      title: 'Bakım, sizi anlamakla başlar.',
      text: 'İyi bakım kişiseldir. Dinlemek, bireysel değerlendirme yapmak ve seçenekleri açıkça anlatmakla başlar.',
      points: ['Bireysel değerlendirme', 'Hasta odaklı iletişim', 'Düşünülmüş tedavi planlaması'],
    },
    tourism: {
      eyebrow: 'Uluslararası hastalar',
      title: 'Türkiye’de diş tedavisi yolculuğunuz.',
      text: 'İlk iletişimden takip görüşmelerine kadar İstanbul’da diş tedavisi düşünürken atılabilecek adımları keşfedin.',
      items: [
        {
          n: '01',
          title: 'İletişime geçin',
          body: 'Genel sorunuzu ve ihtiyaç duyduğunuz bilgi türünü paylaşın.',
        },
        {
          n: '02',
          title: 'Seçeneklerinizi konuşun',
          body: 'Ön görüşmeler, uygun klinik sonraki adımı anlamanıza yardımcı olur.',
        },
        {
          n: '03',
          title: 'Ziyaretinizi planlayın',
          body: 'Seyahat ve randevu planlaması klinik ihtiyaçlarınıza göre şekillenir.',
        },
      ],
    },
    journey: {
      eyebrow: 'Hasta yolculuğu',
      title: 'Adım adım, açık bir yol.',
      text: 'Uzaktan görüşmeler hazırlanmanıza yardımcı olabilir; ancak uygun bir klinik muayenenin yerini tutmaz.',
      steps: [
        { n: '01', title: 'İlk iletişim', body: 'WhatsApp, telefon veya e-posta ile başlayın.' },
        { n: '02', title: 'Bilgi paylaşımı', body: 'Sorularınızı ve önceliklerinizi konuşun.' },
        {
          n: '03',
          title: 'Klinik değerlendirme',
          body: 'Bakım planınız muayene sonrasında değerlendirilir.',
        },
        {
          n: '04',
          title: 'Tedavi ziyareti',
          body: 'Randevular, üzerinde anlaşılan plana göre koordine edilir.',
        },
      ],
    },
    clinic: {
      eyebrow: 'Klinik deneyim',
      title: 'Vividenta Dental İstanbul’u keşfedin.',
      text: 'Elif Rayman’ın profesyonel web sitesi, Suadiye’deki Vividenta Dental Kliniği’ni ilgili klinik ortam olarak tanıtır. Kişisel marka ve klinik kimliği birbirinden ayrıdır.',
      location: 'Suadiye, İstanbul — Türkiye',
      address: 'Suadiye Mahallesi, Bağdat Caddesi 404, Kadıköy / İstanbul',
      verified:
        'Klinik bilgileri geliştirme amacıyla sağlanmıştır; operasyonel detaylar yayından önce doğrulanmalıdır.',
    },
    education: {
      eyebrow: 'Hasta bilgilendirmesi',
      title: 'Gülüşünüzü anlayın.',
      text: 'Açık bilgiler, diş hekimi ziyaretini daha anlaşılır kılabilir. Ağız sağlığı bilgilerini inceleyin ve görüşmeniz için daha iyi sorular hazırlayın.',
      link: 'Hasta bilgilerini inceleyin',
    },
    support: {
      eyebrow: 'Uluslararası hasta desteği',
      title: 'Seyahatinizden önce düşünülmüş bir rehber.',
      text: 'Hangi bilgilerin yararlı olabileceğini, ön planlamanın nasıl ilerlediğini ve Türkiye ziyaretinizi planlarken neleri göz önünde bulundurabileceğinizi öğrenin.',
      items: [
        'Genel bir bilgi talebiyle başlayın',
        'Değerlendirme tamamlanana kadar seyahat planınızı esnek tutun',
        'Randevu planınızla ilgili sorular sorun',
        'Takip iletişimini konuşun',
      ],
    },
    faq: {
      eyebrow: 'Sorularınız için',
      title: 'Biraz daha netlik.',
      items: [
        {
          q: 'Seyahat etmeden önce tedavi hakkında konuşabilir miyim?',
          a: 'Evet. Genel bir bilgi talebiyle başlayabilirsiniz. Her tedavi planı uygun bir klinik muayene sonrasında netleşmelidir.',
        },
        {
          q: 'Vividenta Dental Kliniği nerede?',
          a: 'Vividenta Dental Kliniği İstanbul’un Kadıköy ilçesindeki Suadiye semtindedir. Adres ve yol tarifi için klinik sayfasını inceleyebilirsiniz.',
        },
        {
          q: 'Elif Rayman’a nasıl ulaşabilirim?',
          a: 'WhatsApp, telefon veya e-posta kullanabilirsiniz. WhatsApp, bu web sitesinde uluslararası bilgi talepleri için yapılandırılmış birincil iletişim kanalıdır.',
        },
        {
          q: 'Seyahat ve konaklama düzenlemeleri garanti edilir mi?',
          a: 'Hayır. Seyahat ve konaklamayla ilgili destek detayları, rezervasyon yapmadan önce kişisel durumunuza göre netleştirilmelidir.',
        },
      ],
    },
    cta: {
      eyebrow: 'İletişime başlayın',
      title: 'Gülüşünüz hakkında konuşalım.',
      text: 'Diş bakımı, tedavi bilgileri veya uluslararası hasta süreci hakkında genel bir soru sorun.',
    },
    footer: {
      location: 'Türkiye, İstanbul',
      intro: 'Diş Hekimliği & Sağlık Turizmi',
      explore: 'Keşfet',
      resources: 'Kaynaklar',
      contact: 'İletişim',
      legal: 'Yasal',
      rights: 'Tüm hakları saklıdır.',
      disclaimer:
        'Yalnızca eğitim amaçlı bilgilendirmedir. Klinik muayenenin veya profesyonel tıbbi tavsiyenin yerini tutmaz.',
    },
  },
} as const;
