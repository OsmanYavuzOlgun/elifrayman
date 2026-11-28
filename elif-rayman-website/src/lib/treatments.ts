// Patient-information content for treatment pages (EN + TR).
// Educational, general information only. No guarantees, prices or success rates.

export type TreatmentSlug = 'smile-design' | 'dental-implants' | 'veneers' | 'preventive-care';

export const treatmentSlugs: TreatmentSlug[] = ['smile-design', 'dental-implants', 'veneers', 'preventive-care'];

export type TreatmentContent = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  overview: string[];
  suitableFor: string[];
  steps: { title: string; body: string }[];
  facts: { label: string; value: string }[];
  aftercare: string[];
  considerations: string[];
  faqs: { q: string; a: string }[];
};

const en: Record<TreatmentSlug, TreatmentContent> = {
  'smile-design': {
    title: 'Smile design',
    metaTitle: 'Smile Design in İstanbul | Dt. Elif Rayman',
    metaDescription:
      'Smile design in İstanbul with Dt. Elif Rayman: how tooth shape, colour and proportions are planned, which treatments may be involved and what to expect.',
    lead:
      'Smile design is a planning process that looks at your teeth, gums, lips and face together, so that any treatment you choose is guided by a clear, shared picture of the result you are aiming for.',
    overview: [
      'Rather than a single procedure, smile design is a way of planning. It starts with a careful look at the health of your teeth and gums, then considers the shape, size, colour and proportions of your teeth in relation to your lips, your facial features and the way you speak and smile. Photographs, intraoral scans or models are often used so that the plan can be discussed visually.',
      'Depending on what the examination shows and what you would like to change, a plan may include one or more treatments such as professional whitening, composite bonding, veneers or crowns, orthodontic alignment or gum contouring. In some cases a trial version, often called a mock-up, can be placed temporarily on the teeth so you can see and feel the proposed shape before anything is finalised.',
      'Every smile is different, and so is every plan. Some people need only small refinements, while others benefit from a staged approach over several months. Which options are suitable, how many visits are needed and how long the process takes can only be decided after a clinical examination and, where needed, X-rays or other imaging.',
    ],
    suitableFor: [
      'People who feel their teeth look uneven in shape, size or length',
      'Those concerned about discolouration that has not responded to home care',
      'Patients with small gaps, chipped edges or worn teeth',
      'People who show more gum than they would like when smiling',
      'Those planning several cosmetic treatments and wanting them coordinated',
      'International patients who would like a clear plan before deciding on travel',
    ],
    steps: [
      {
        title: 'Consultation and examination',
        body: 'We talk about what you would like to change and why. Your teeth, gums, bite and existing restorations are examined, and X-rays are taken where needed to check for decay, gum disease or other issues that should be treated first.',
      },
      {
        title: 'Records and analysis',
        body: 'Photographs, videos and digital scans or impressions may be taken. These help assess proportions, the smile line, tooth colour and how your teeth relate to your lips and face.',
      },
      {
        title: 'Planning and discussion',
        body: 'A proposed plan is prepared and explained, including the treatments it may involve, the order in which they would be done, the alternatives and their limitations. You have time to ask questions before deciding.',
      },
      {
        title: 'Trial or mock-up',
        body: 'Where appropriate, a temporary mock-up can be tried in the mouth so you can preview the planned shape and give feedback. Adjustments are often made at this stage.',
      },
      {
        title: 'Treatment phase',
        body: 'The agreed treatments are carried out, sometimes in stages. For example, whitening or orthodontic alignment may come before bonding or veneers so that the final colour and position can be matched.',
      },
      {
        title: 'Review and maintenance',
        body: 'A follow-up visit checks your bite, comfort and gum health. Ongoing check-ups and cleanings help look after both your natural teeth and any restorations.',
      },
    ],
    facts: [
      { label: 'Planning', value: 'Exam, photos and scans' },
      { label: 'Typical visits', value: 'Varies with the plan' },
      { label: 'Overall timeline', value: 'Weeks to months' },
      { label: 'Anaesthesia', value: 'Local, if needed' },
    ],
    aftercare: [
      'Keep up thorough brushing twice a day and clean between your teeth daily.',
      'Attend the follow-up and regular check-ups your dentist recommends.',
      'Limit strongly staining foods and drinks, especially in the first days after whitening or bonding.',
      'Avoid biting hard objects such as ice, pens or nutshells.',
      'If you clench or grind your teeth, ask whether a night guard is advisable.',
      'Contact the clinic if anything feels sharp, loose or uncomfortable.',
    ],
    considerations: [
      'Healthy teeth and gums come first. Decay or gum disease usually needs to be treated before cosmetic work begins.',
      'A digital design or mock-up is a planning tool. The final result depends on your individual anatomy and can differ from a simulation.',
      'Some options, such as veneers or crowns, may require removing tooth structure, which cannot be reversed.',
      'Restorations and whitening results do not last indefinitely and may need maintenance or renewal over time.',
      'More conservative options, such as whitening, bonding or orthodontics alone, may be enough for some people.',
      'Suitability, the number of visits and the timeline are decided only after a clinical examination and any imaging needed.',
    ],
    faqs: [
      {
        q: 'Is smile design a single treatment?',
        a: 'No. It is a planning approach. The plan may include one treatment or a combination, depending on your examination and your goals.',
      },
      {
        q: 'Will I be able to see the result in advance?',
        a: 'Digital planning and, where suitable, a temporary mock-up can give a good impression of the proposed shape. They are a guide rather than an exact preview, as the final outcome depends on your teeth and gums.',
      },
      {
        q: 'How long does the whole process take?',
        a: 'It varies widely. Minor refinements may need only a few visits, while plans involving orthodontics or several stages can take months. A timeline can be suggested after your examination.',
      },
      {
        q: 'Can I complete smile design during one trip to İstanbul?',
        a: 'Some plans can be completed over a short stay, while others need more than one visit or trip. We recommend having an assessment, or sharing recent records, before booking travel.',
      },
      {
        q: 'Does smile design always mean veneers?',
        a: 'Not at all. Many plans rely on less invasive options such as whitening, bonding, orthodontic alignment or gum contouring. Veneers are considered only when they suit the situation.',
      },
    ],
  },

  'dental-implants': {
    title: 'Dental implants',
    metaTitle: 'Dental Implants in İstanbul | Dt. Elif Rayman',
    metaDescription:
      'Dental implants in İstanbul: how an implant replaces a missing tooth root, the healing period, when bone grafting may be needed and what aftercare involves.',
    lead:
      'A dental implant is a small titanium post placed in the jawbone to replace the root of a missing tooth. Once it has healed, it can support a crown, a bridge or a denture.',
    overview: [
      'When a tooth is lost, the gap can affect chewing, speech and the position of neighbouring teeth, and the bone in that area tends to shrink over time. An implant is one of several ways to replace a missing tooth. It is placed into the bone under local anaesthesia and acts as an artificial root.',
      'After placement, the bone gradually bonds to the implant surface, a process called osseointegration. This healing period is commonly measured in months and varies with the location in the mouth, the quality and quantity of bone and your general health. Once the implant is stable, a custom crown or other restoration is attached. In some situations a temporary tooth can be fitted earlier, but this depends on clinical conditions.',
      'Not everyone is a candidate for implants straight away. If there is not enough bone, a bone graft or sinus lift may be needed first, which adds to the overall timeline. Gum health, smoking, diabetes and certain medications can also affect healing. Whether an implant is suitable for you, and how the treatment would be staged, is decided only after a clinical examination and 3D imaging where needed.',
    ],
    suitableFor: [
      'Adults with one or more missing teeth',
      'People whose damaged tooth cannot be saved and is planned for extraction',
      'Those who would prefer not to have neighbouring teeth prepared for a bridge',
      'Denture wearers looking for a more stable option',
      'Patients with generally good health and treated, stable gums',
      'International patients able to plan for more than one visit over several months',
    ],
    steps: [
      {
        title: 'Consultation and examination',
        body: 'Your medical history, teeth, gums and bite are assessed. X-rays and often a 3D scan (CBCT) are used to evaluate bone volume and the position of nerves and sinuses.',
      },
      {
        title: 'Treatment planning',
        body: 'The plan covers the number and position of implants, whether bone grafting is needed, the type of final restoration and the expected stages. Alternatives such as bridges or dentures are also discussed.',
      },
      {
        title: 'Preparatory treatment',
        body: 'Any gum disease or decay is treated first. If needed, a tooth is extracted and a bone graft or sinus lift may be carried out, which can require its own healing period.',
      },
      {
        title: 'Implant placement',
        body: 'Under local anaesthesia, the implant is placed into the jawbone. The gum is closed with stitches or a healing cap, and you receive written aftercare instructions.',
      },
      {
        title: 'Healing period',
        body: 'Over the following months the bone bonds to the implant. A temporary solution may be provided during this time where appropriate. Check-ups confirm that healing is progressing.',
      },
      {
        title: 'Final restoration',
        body: 'Once the implant is stable, impressions or scans are taken and a custom crown, bridge or denture is fitted. Your bite is checked and adjusted for comfort.',
      },
    ],
    facts: [
      { label: 'Healing period', value: 'Often 2–6 months' },
      { label: 'Typical visits', value: 'Several, over months' },
      { label: 'Anaesthesia', value: 'Local' },
      { label: 'Trips for visitors', value: 'Often two or more' },
    ],
    aftercare: [
      'Follow the instructions given on the day, including any prescribed medication and mouth rinses.',
      'Eat soft foods and avoid chewing on the implant side during the early healing phase.',
      'Avoid smoking, as it can interfere with healing.',
      'Keep the area clean with gentle brushing as advised, and use interdental brushes or a water flosser once healed.',
      'Attend all review appointments, including after the crown is fitted.',
      'Contact the clinic if you notice increasing swelling, bleeding, pain or a loose component.',
    ],
    considerations: [
      'Implants require enough healthy bone. Bone grafting or a sinus lift may be needed, which extends the timeline.',
      'Smoking, uncontrolled diabetes, active gum disease and some medications can affect healing and long-term stability.',
      'As with any surgical procedure, there are risks such as swelling, bruising, infection or, rarely, nerve or sinus involvement. These are explained before treatment.',
      'Implants need lifelong care. Inflammation around implants (peri-implantitis) can develop if plaque is not controlled.',
      'Alternatives include fixed bridges and removable dentures, each with its own advantages and limitations.',
      'Suitability, the number of stages and the overall timeline are decided only after a clinical examination and imaging.',
    ],
    faqs: [
      {
        q: 'How long does implant treatment take?',
        a: 'It depends on your bone, whether grafting is needed and the area of the mouth. The healing period after placement is commonly measured in months, so the full process often spans several months.',
      },
      {
        q: 'Can I have implants placed and finished in one trip?',
        a: 'Usually the implant is placed on one visit and the final crown is fitted after healing, which often means at least two trips. Travel should be planned after your assessment, once the stages are clear.',
      },
      {
        q: 'Is the procedure uncomfortable?',
        a: 'Implant placement is carried out under local anaesthesia. Some tenderness or swelling afterwards is common and is usually managed with the medication and advice provided.',
      },
      {
        q: 'Am I too old for implants?',
        a: 'Age alone is rarely the deciding factor. General health, bone condition and gum health matter more, and these are assessed during the examination.',
      },
      {
        q: 'Do implants need special care?',
        a: 'They need the same daily care as natural teeth, often with interdental brushes, plus regular check-ups and professional cleaning to keep the surrounding gum and bone healthy.',
      },
    ],
  },

  veneers: {
    title: 'Veneers',
    metaTitle: 'Veneers in İstanbul | Dt. Elif Rayman',
    metaDescription:
      'Porcelain and composite veneers in İstanbul: what veneers can change, how much tooth preparation may be needed, who may be suitable and how to care for them.',
    lead:
      'Veneers are thin layers of porcelain or composite resin bonded to the front surface of teeth to change their shape, colour or proportions.',
    overview: [
      'Veneers are used to improve the appearance of front teeth that are discoloured, chipped, worn, slightly misaligned or uneven in size. Porcelain (laminate) veneers are made in a dental laboratory and are known for their stain resistance and natural translucency. Composite veneers are built up directly on the tooth, often in a single visit, and are easier to repair, though they may need polishing or renewal sooner.',
      'To make room for the veneer and to achieve a natural contour, some enamel is often removed from the front of the tooth. The amount varies with the case and can sometimes be very small, but enamel does not grow back, so this step is irreversible. In selected situations little or no preparation is needed. Your dentist will explain what is planned for your teeth before you decide.',
      'Veneers are a cosmetic treatment and are not a substitute for treating decay, gum disease or bite problems, which should be addressed first. Clenching or grinding can put veneers at risk and may need to be managed with a night guard. Whether veneers are suitable, which material fits your situation and how many visits are needed is decided only after a clinical examination.',
    ],
    suitableFor: [
      'People with discolouration that whitening has not improved enough',
      'Those with chipped, worn or uneven front teeth',
      'Patients with small gaps between front teeth',
      'People with slightly misaligned teeth who do not wish to have orthodontic treatment',
      'Those who have healthy teeth and gums and a stable bite',
    ],
    steps: [
      {
        title: 'Consultation and examination',
        body: 'Your teeth, gums, bite and any existing fillings are examined, with X-rays where needed. We discuss what you would like to change and whether veneers or a more conservative option would suit you.',
      },
      {
        title: 'Planning and preview',
        body: 'Photographs and scans are taken to plan shape and proportions. A temporary mock-up may be tried in the mouth so you can preview and adjust the design.',
      },
      {
        title: 'Tooth preparation',
        body: 'For porcelain veneers, a thin layer of enamel is usually reshaped under local anaesthesia if needed. Scans or impressions are then taken and temporary veneers may be placed.',
      },
      {
        title: 'Laboratory work',
        body: 'Porcelain veneers are crafted in a dental laboratory to the agreed design. For composite veneers this step is skipped, as the material is shaped directly on the tooth.',
      },
      {
        title: 'Try-in and bonding',
        body: 'The veneers are checked for fit, shape and colour before being bonded in place. Your bite is checked and any small adjustments are made.',
      },
      {
        title: 'Review',
        body: 'A follow-up visit checks the gums around the veneers and your bite. A night guard may be recommended if you clench or grind.',
      },
    ],
    facts: [
      { label: 'Materials', value: 'Porcelain or composite' },
      { label: 'Typical visits', value: '2–3 for porcelain' },
      { label: 'Lab time', value: 'Often 1–2 weeks' },
      { label: 'Anaesthesia', value: 'Local, if needed' },
    ],
    aftercare: [
      'Brush twice daily with a non-abrasive toothpaste and clean between your teeth every day.',
      'Avoid biting hard objects such as ice, nutshells or pens, and do not use your teeth as tools.',
      'Wear a night guard if one has been recommended for clenching or grinding.',
      'Composite veneers can stain over time, so limit strongly coloured drinks and smoking.',
      'Keep up regular check-ups and professional cleaning to look after the gums around the veneers.',
      'Contact the clinic promptly if a veneer chips, feels rough or comes loose.',
    ],
    considerations: [
      'Enamel preparation, when needed, is irreversible. Once prepared, the teeth will generally always need some form of covering.',
      'Veneers do not last indefinitely. They may need repair or replacement over time, and composite usually needs more maintenance than porcelain.',
      'Clenching, grinding and certain bite patterns increase the risk of chipping or debonding.',
      'Decay, gum disease and larger bite problems should be treated first; veneers do not correct these.',
      'Whitening, bonding or orthodontics may achieve the desired change with less tooth preparation in some cases.',
      'Suitability, material choice and the number of visits are decided only after a clinical examination.',
    ],
    faqs: [
      {
        q: 'What is the difference between porcelain and composite veneers?',
        a: 'Porcelain veneers are made in a laboratory and tend to resist staining well. Composite veneers are shaped directly on the tooth, are easier to repair and often need less preparation, but may need polishing or renewal more often.',
      },
      {
        q: 'Do my teeth have to be filed down?',
        a: 'Often some enamel is removed so the veneer looks natural and is not bulky. The amount depends on your teeth and the plan, and in some cases minimal or no preparation is possible. This is discussed before treatment.',
      },
      {
        q: 'How long do veneers last?',
        a: 'This varies with the material, your bite, your habits and how well they are cared for. All veneers may eventually need maintenance or replacement.',
      },
      {
        q: 'How long should I stay in İstanbul for porcelain veneers?',
        a: 'Porcelain veneers usually involve at least two appointments separated by laboratory time, often around one to two weeks. The exact schedule should be confirmed after your examination, before you book travel.',
      },
      {
        q: 'Can veneers be whitened later?',
        a: 'Porcelain does not change colour with whitening. If you are considering whitening, it is usually done before veneers so that the veneers can be matched to your natural teeth.',
      },
    ],
  },

  'preventive-care': {
    title: 'Preventive care',
    metaTitle: 'Preventive Dental Care in İstanbul | Dt. Elif Rayman',
    metaDescription:
      'Preventive dental care in İstanbul: check-ups, professional cleaning, fluoride, fissure sealants and daily habits that help keep teeth and gums healthy.',
    lead:
      'Preventive care aims to keep teeth and gums healthy and to spot problems early, when they are usually simpler to manage.',
    overview: [
      'Many dental problems, including tooth decay and gum disease, develop gradually and may cause no symptoms at first. Regular check-ups allow your dentist to look for early signs, monitor existing fillings and restorations, and give advice tailored to your mouth and lifestyle.',
      'Professional cleaning removes plaque and tartar from areas that are hard to reach with a toothbrush, particularly along and below the gum line. Depending on your risk, preventive care may also include fluoride applications to strengthen enamel and fissure sealants, which are thin protective coatings placed on the grooves of back teeth, most often in children and teenagers.',
      'What happens at home matters just as much: brushing twice a day with a fluoride toothpaste, cleaning between the teeth, limiting how often you have sugary foods and drinks, and not smoking. How often you should return for check-ups and cleaning is decided by your dentist based on your individual needs and examination findings.',
    ],
    suitableFor: [
      'Children, teenagers and adults of all ages',
      'People who have not had a dental check-up for some time',
      'Those with bleeding gums, sensitivity or bad breath',
      'Patients with fillings, crowns, implants or veneers that need monitoring',
      'People with a higher risk of decay, such as frequent snacking or a dry mouth',
      'Visitors who would like a check-up and cleaning during a stay in İstanbul',
    ],
    steps: [
      {
        title: 'Consultation and examination',
        body: 'We review your medical and dental history and any concerns. Teeth, gums, bite, soft tissues and existing restorations are examined.',
      },
      {
        title: 'X-rays where needed',
        body: 'X-rays may be taken to check between the teeth and below the gum line, where problems are not visible. How often they are needed depends on your individual risk.',
      },
      {
        title: 'Professional cleaning',
        body: 'Plaque and tartar are removed with hand instruments and ultrasonic scalers, followed by polishing to remove surface stains.',
      },
      {
        title: 'Preventive treatments',
        body: 'Where appropriate, fluoride varnish may be applied, or fissure sealants placed on the grooves of back teeth.',
      },
      {
        title: 'Personal advice',
        body: 'You receive guidance on brushing technique, cleaning between teeth, diet and any habits that may affect your oral health.',
      },
      {
        title: 'Recall planning',
        body: 'Your dentist recommends when to return, based on your gum health and risk of decay. If treatment is needed, a separate plan is discussed.',
      },
    ],
    facts: [
      { label: 'Recall interval', value: 'Set by your dentist' },
      { label: 'Cleaning visit', value: 'Often 30–60 minutes' },
      { label: 'Anaesthesia', value: 'Rarely needed' },
      { label: 'Suitable ages', value: 'Children and adults' },
    ],
    aftercare: [
      'Brush twice a day for about two minutes with a fluoride toothpaste.',
      'Clean between your teeth once a day with floss or interdental brushes.',
      'Keep sugary snacks and drinks to mealtimes rather than throughout the day.',
      'Some sensitivity or gum tenderness after a cleaning is common and usually settles within a few days.',
      'Avoid smoking, which affects gum health and healing.',
      'Return for check-ups at the interval your dentist recommends.',
    ],
    considerations: [
      'Preventive care lowers the risk of problems but cannot rule them out completely.',
      'A routine cleaning is different from gum treatment. If gum disease is found, deeper cleaning and closer follow-up may be needed.',
      'Fissure sealants can wear or come away over time and are checked at regular visits.',
      'Fluoride recommendations depend on age and risk and are tailored by your dentist.',
      'The right recall interval varies from person to person and is decided after an examination.',
    ],
    faqs: [
      {
        q: 'How often should I have a check-up?',
        a: 'There is no single interval that suits everyone. Your dentist will recommend how often to return based on your gum health, history of decay and other individual factors.',
      },
      {
        q: 'Will professional cleaning damage my enamel?',
        a: 'Professional cleaning is designed to remove plaque and tartar without harming healthy enamel. Some temporary sensitivity can occur, especially if there was a lot of tartar.',
      },
      {
        q: 'Are fissure sealants only for children?',
        a: 'They are most often placed on children’s and teenagers’ back teeth soon after they come through, but they may also be considered for adults with deep grooves and no decay.',
      },
      {
        q: 'My gums bleed when I brush. Should I stop brushing there?',
        a: 'No. Bleeding is often a sign of gum inflammation caused by plaque. Keep brushing gently and have your gums examined so the cause can be identified.',
      },
      {
        q: 'Can I book a check-up during a short visit to İstanbul?',
        a: 'Yes, a check-up and cleaning can often be arranged within a single appointment. If further treatment is needed, it will be planned separately after the examination.',
      },
    ],
  },
};

const tr: Record<TreatmentSlug, TreatmentContent> = {
  'smile-design': {
    title: 'Gülüş tasarımı',
    metaTitle: 'İstanbul’da Gülüş Tasarımı | Dt. Elif Rayman',
    metaDescription:
      'İstanbul’da gülüş tasarımı: dişlerin biçimi, rengi ve oranlarının nasıl planlandığı, sürece hangi tedavilerin dahil olabileceği ve sizi neler beklediği.',
    lead:
      'Gülüş tasarımı; dişlerinizi, diş etlerinizi, dudaklarınızı ve yüz hatlarınızı bir bütün olarak değerlendiren bir planlama sürecidir. Böylece seçeceğiniz her tedavi, birlikte belirlediğimiz net bir hedefe göre şekillenir.',
    overview: [
      'Gülüş tasarımı tek başına bir işlem değil, bir planlama yaklaşımıdır. Süreç, diş ve diş eti sağlığınızın dikkatle incelenmesiyle başlar. Ardından dişlerinizin biçimi, boyu, rengi ve birbirine olan oranları; dudaklarınız, yüz hatlarınız, konuşmanız ve gülüşünüzle birlikte ele alınır. Planın görsel olarak konuşulabilmesi için çoğu zaman fotoğraf, ağız içi tarama ya da ölçüden yararlanılır.',
      'Muayene bulgularına ve değiştirmek istediklerinize göre plan; profesyonel diş beyazlatma, kompozit bonding, lamina veneer ya da kron, ortodontik tedavi veya diş eti şekillendirme gibi bir ya da birden fazla tedaviyi içerebilir. Bazı durumlarda, “mock-up” adı verilen deneme modeli dişlerin üzerine geçici olarak uygulanır; böylece önerilen formu kesinleşmeden önce görebilir ve hissedebilirsiniz.',
      'Her gülüş farklıdır, dolayısıyla her plan da kişiye özeldir. Kimi hastalar için küçük dokunuşlar yeterli olurken, kimileri için birkaç aya yayılan aşamalı bir plan daha uygun olabilir. Hangi seçeneklerin size uygun olduğu, kaç seans gerektiği ve sürecin ne kadar süreceği ancak klinik muayene ve gerektiğinde röntgen ya da diğer görüntüleme yöntemleriyle yapılan değerlendirme sonrasında belirlenebilir.',
    ],
    suitableFor: [
      'Dişlerinin biçim, boy ya da uzunluk açısından düzensiz göründüğünü düşünenler',
      'Evde bakımla geçmeyen renk değişikliklerinden rahatsız olanlar',
      'Dişlerinde küçük aralıklar, kırık kenarlar ya da aşınmalar bulunanlar',
      'Gülerken diş etlerinin istediğinden fazla göründüğünü düşünenler',
      'Birden fazla estetik tedaviyi bir arada ve uyumlu şekilde planlamak isteyenler',
      'Seyahat kararı vermeden önce net bir plan görmek isteyen yurt dışından gelen hastalar',
    ],
    steps: [
      {
        title: 'Görüşme ve muayene',
        body: 'Neleri değiştirmek istediğinizi ve beklentilerinizi konuşuruz. Dişleriniz, diş etleriniz, kapanışınız ve mevcut dolgu ya da kaplamalarınız incelenir; önce tedavi edilmesi gereken çürük, diş eti hastalığı gibi sorunlar için gerektiğinde röntgen alınır.',
      },
      {
        title: 'Kayıtlar ve analiz',
        body: 'Fotoğraf, video ve dijital tarama ya da ölçü alınabilir. Bu kayıtlar; oranların, gülüş hattının, diş renginin ve dişlerin dudak ve yüzle ilişkisinin değerlendirilmesine yardımcı olur.',
      },
      {
        title: 'Planlama ve bilgilendirme',
        body: 'Önerilen plan hazırlanır ve size ayrıntılı olarak anlatılır: içerebileceği tedaviler, uygulanma sırası, alternatifler ve sınırlamalar. Karar vermeden önce tüm sorularınızı sormak için zamanınız olur.',
      },
      {
        title: 'Deneme ya da mock-up',
        body: 'Uygun durumlarda, planlanan formu önceden görebilmeniz için ağız içinde geçici bir deneme yapılır. Bu aşamada görüşlerinize göre çoğu zaman düzenlemeler yapılır.',
      },
      {
        title: 'Tedavi aşaması',
        body: 'Üzerinde anlaşılan tedaviler, gerekirse aşamalar halinde uygulanır. Örneğin son renk ve konumun doğru belirlenebilmesi için beyazlatma ya da ortodontik tedavi, bonding veya lamina veneerden önce yapılabilir.',
      },
      {
        title: 'Kontrol ve bakım',
        body: 'Kontrol randevusunda kapanışınız, konforunuz ve diş eti sağlığınız değerlendirilir. Düzenli kontroller ve profesyonel temizlik, hem doğal dişlerinizi hem de yapılan restorasyonları korumaya yardımcı olur.',
      },
    ],
    facts: [
      { label: 'Planlama', value: 'Muayene, fotoğraf, tarama' },
      { label: 'Seans sayısı', value: 'Plana göre değişir' },
      { label: 'Toplam süre', value: 'Birkaç hafta ile birkaç ay' },
      { label: 'Anestezi', value: 'Gerekirse lokal' },
    ],
    aftercare: [
      'Günde iki kez özenle fırçalamaya ve her gün diş aralarını temizlemeye devam edin.',
      'Hekiminizin önerdiği kontrol ve düzenli muayene randevularını aksatmayın.',
      'Özellikle beyazlatma ya da bonding sonrasındaki ilk günlerde çay, kahve gibi renk bırakan yiyecek ve içecekleri sınırlayın.',
      'Buz, kalem, kabuklu yemiş gibi sert cisimleri dişlerinizle ısırmaktan kaçının.',
      'Dişlerinizi sıkıyor ya da gıcırdatıyorsanız gece plağı gerekip gerekmediğini hekiminize danışın.',
      'Keskin, oynayan ya da rahatsızlık veren bir şey fark ederseniz klinikle iletişime geçin.',
    ],
    considerations: [
      'Önce sağlıklı diş ve diş eti gelir. Çürük ya da diş eti hastalığı varsa estetik tedaviye geçmeden önce genellikle bunların tedavi edilmesi gerekir.',
      'Dijital tasarım ve mock-up birer planlama aracıdır. Sonuç, kişisel anatominize bağlıdır ve simülasyondan farklı olabilir.',
      'Lamina veneer ya da kron gibi bazı seçenekler diş dokusundan bir miktar aşındırma gerektirebilir; bu işlem geri alınamaz.',
      'Restorasyonlar ve beyazlatma sonuçları ömür boyu sürmez; zamanla bakım ya da yenileme gerekebilir.',
      'Bazı kişiler için yalnızca beyazlatma, bonding ya da ortodonti gibi daha koruyucu seçenekler yeterli olabilir.',
      'Uygunluk, seans sayısı ve süre ancak klinik muayene ve gerekli görüntülemeler sonrasında belirlenir.',
    ],
    faqs: [
      {
        q: 'Gülüş tasarımı tek bir tedavi mi?',
        a: 'Hayır. Gülüş tasarımı bir planlama yaklaşımıdır. Muayene bulgularınıza ve hedeflerinize göre plan tek bir tedaviden ya da birkaç tedavinin birleşiminden oluşabilir.',
      },
      {
        q: 'Sonucu önceden görebilir miyim?',
        a: 'Dijital planlama ve uygun durumlarda geçici bir mock-up, önerilen form hakkında iyi bir fikir verebilir. Ancak bunlar birebir bir önizleme değil, yol göstericidir; sonuç dişlerinize ve diş etlerinize bağlıdır.',
      },
      {
        q: 'Sürecin tamamı ne kadar sürer?',
        a: 'Bu kişiden kişiye büyük farklılık gösterir. Küçük düzenlemeler birkaç seansta tamamlanabilirken, ortodonti ya da birden fazla aşama içeren planlar aylar sürebilir. Muayeneden sonra size bir zaman planı önerilebilir.',
      },
      {
        q: 'Gülüş tasarımını İstanbul’a tek bir gelişimde tamamlayabilir miyim?',
        a: 'Bazı planlar kısa bir konaklamada tamamlanabilirken, bazıları birden fazla seans ya da seyahat gerektirir. Seyahatinizi planlamadan önce muayene olmanız ya da güncel kayıtlarınızı paylaşmanız en doğrusu olacaktır.',
      },
      {
        q: 'Gülüş tasarımı her zaman lamina veneer anlamına mı gelir?',
        a: 'Kesinlikle hayır. Pek çok plan beyazlatma, bonding, ortodontik tedavi ya da diş eti şekillendirme gibi daha az müdahaleli seçeneklere dayanır. Lamina veneer yalnızca duruma uygun olduğunda gündeme gelir.',
      },
    ],
  },

  'dental-implants': {
    title: 'Diş implantları',
    metaTitle: 'İstanbul’da Diş İmplantı | Dt. Elif Rayman',
    metaDescription:
      'İstanbul’da diş implantı: implantın eksik diş kökünün yerini nasıl aldığı, iyileşme süreci, kemik greftinin ne zaman gerekebileceği ve tedavi sonrası bakım.',
    lead:
      'Diş implantı, eksik bir dişin kökünün yerine çene kemiğine yerleştirilen küçük bir titanyum vidadır. İyileşme tamamlandıktan sonra üzerine kron, köprü ya da protez yapılabilir.',
    overview: [
      'Bir diş kaybedildiğinde oluşan boşluk; çiğneme ve konuşmayı, komşu dişlerin konumunu etkileyebilir ve o bölgedeki kemik zamanla erime eğilimi gösterir. İmplant, eksik dişin yerine konmasında kullanılan seçeneklerden biridir. Lokal anestezi altında kemiğe yerleştirilir ve yapay bir diş kökü görevi görür.',
      'Yerleştirildikten sonra kemik, implant yüzeyiyle zamanla kaynaşır; bu sürece osseointegrasyon denir. İyileşme süresi çoğunlukla aylarla ifade edilir ve implantın ağız içindeki konumuna, kemiğin kalitesi ve miktarına ve genel sağlık durumunuza göre değişir. İmplant yeterince sağlamlaştığında üzerine size özel hazırlanan kron ya da başka bir restorasyon takılır. Bazı durumlarda daha erken bir aşamada geçici diş yapılabilir; ancak bu, klinik koşullara bağlıdır.',
      'Herkes hemen implant için uygun olmayabilir. Kemik miktarı yetersizse önce kemik grefti ya da sinüs lifting işlemi gerekebilir; bu da toplam süreyi uzatır. Diş eti sağlığı, sigara kullanımı, diyabet ve bazı ilaçlar da iyileşmeyi etkileyebilir. İmplantın size uygun olup olmadığı ve tedavinin hangi aşamalarla ilerleyeceği ancak klinik muayene ve gerektiğinde üç boyutlu görüntüleme sonrasında belirlenir.',
    ],
    suitableFor: [
      'Bir ya da birden fazla dişi eksik olan yetişkinler',
      'Kurtarılamayan ve çekimi planlanan bir dişi olanlar',
      'Köprü için komşu dişlerinin kesilmesini istemeyenler',
      'Daha sabit bir çözüm arayan hareketli protez kullanıcıları',
      'Genel sağlığı iyi, diş eti sorunları tedavi edilmiş ve dengede olan hastalar',
      'Birkaç aya yayılan, birden fazla gelişi planlayabilecek yurt dışından gelen hastalar',
    ],
    steps: [
      {
        title: 'Görüşme ve muayene',
        body: 'Sağlık geçmişiniz, dişleriniz, diş etleriniz ve kapanışınız değerlendirilir. Kemik hacmini, sinir ve sinüslerin konumunu incelemek için röntgen ve çoğu zaman üç boyutlu tomografi (CBCT) kullanılır.',
      },
      {
        title: 'Tedavi planlaması',
        body: 'Planda implantların sayısı ve konumu, kemik grefti gerekip gerekmediği, son restorasyonun türü ve beklenen aşamalar yer alır. Köprü ya da protez gibi alternatifler de konuşulur.',
      },
      {
        title: 'Hazırlık tedavileri',
        body: 'Varsa diş eti hastalığı ve çürükler önce tedavi edilir. Gerekiyorsa diş çekilir; kemik grefti ya da sinüs lifting uygulanabilir. Bu işlemler kendi iyileşme sürelerini gerektirebilir.',
      },
      {
        title: 'İmplantın yerleştirilmesi',
        body: 'Lokal anestezi altında implant çene kemiğine yerleştirilir. Diş eti dikişle ya da iyileşme başlığıyla kapatılır ve size yazılı bakım talimatları verilir.',
      },
      {
        title: 'İyileşme dönemi',
        body: 'Takip eden aylar boyunca kemik implantla kaynaşır. Uygun durumlarda bu süreçte geçici bir çözüm sağlanabilir. Kontrol randevularında iyileşmenin seyri değerlendirilir.',
      },
      {
        title: 'Son restorasyon',
        body: 'İmplant yeterince sağlamlaştığında ölçü ya da tarama alınır ve size özel kron, köprü veya protez takılır. Kapanışınız kontrol edilir ve rahat edeceğiniz şekilde ayarlanır.',
      },
    ],
    facts: [
      { label: 'İyileşme süresi', value: 'Çoğunlukla 2–6 ay' },
      { label: 'Seans sayısı', value: 'Aylara yayılan birkaç seans' },
      { label: 'Anestezi', value: 'Lokal' },
      { label: 'Yurt dışından gelişler', value: 'Çoğunlukla iki veya daha fazla' },
    ],
    aftercare: [
      'İşlem günü verilen talimatlara, reçete edilen ilaçlara ve ağız gargaralarına uyun.',
      'İyileşmenin ilk döneminde yumuşak gıdalar tüketin ve implant tarafıyla çiğnemekten kaçının.',
      'Sigara iyileşmeyi olumsuz etkileyebileceğinden sigara içmeyin.',
      'Bölgeyi önerildiği şekilde nazikçe fırçalayarak temiz tutun; iyileşme sonrasında ara yüz fırçası ya da ağız duşu kullanın.',
      'Kron takıldıktan sonrakiler de dahil olmak üzere tüm kontrol randevularına gelin.',
      'Artan şişlik, kanama, ağrı ya da gevşeyen bir parça fark ederseniz klinikle iletişime geçin.',
    ],
    considerations: [
      'İmplant için yeterli miktarda sağlıklı kemik gerekir. Kemik grefti ya da sinüs lifting gerekebilir; bu da süreyi uzatır.',
      'Sigara, kontrol altında olmayan diyabet, aktif diş eti hastalığı ve bazı ilaçlar iyileşmeyi ve uzun dönem dayanıklılığı etkileyebilir.',
      'Her cerrahi işlemde olduğu gibi şişlik, morarma, enfeksiyon ya da nadiren sinir veya sinüsle ilgili sorunlar gibi riskler vardır. Bunlar tedaviden önce size açıklanır.',
      'İmplantlar ömür boyu bakım ister. Plak kontrol altına alınmazsa implant çevresinde iltihaplanma (periimplantitis) gelişebilir.',
      'Sabit köprü ve hareketli protez de seçenekler arasındadır; her birinin kendine göre avantajları ve sınırlamaları vardır.',
      'Uygunluk, aşama sayısı ve toplam süre ancak klinik muayene ve görüntüleme sonrasında belirlenir.',
    ],
    faqs: [
      {
        q: 'İmplant tedavisi ne kadar sürer?',
        a: 'Bu; kemik durumunuza, greft gerekip gerekmediğine ve implantın ağızdaki konumuna bağlıdır. Yerleştirme sonrası iyileşme süresi çoğunlukla aylarla ölçüldüğü için tedavinin tamamı genellikle birkaç aya yayılır.',
      },
      {
        q: 'İmplant tek bir gelişte yapılıp tamamlanabilir mi?',
        a: 'Genellikle implant bir seansta yerleştirilir, son kron ise iyileşmenin ardından takılır; bu da çoğu zaman en az iki geliş anlamına gelir. Seyahatinizi, aşamalar netleştikten sonra, muayenenin ardından planlamanız önerilir.',
      },
      {
        q: 'İşlem sırasında rahatsızlık duyar mıyım?',
        a: 'İmplant lokal anestezi altında yerleştirilir. Sonrasında bir miktar hassasiyet ya da şişlik görülmesi olağandır ve genellikle verilen ilaçlar ve önerilerle kontrol altına alınır.',
      },
      {
        q: 'İmplant için yaşım ileri mi?',
        a: 'Yaş tek başına nadiren belirleyicidir. Genel sağlık durumu, kemik yapısı ve diş eti sağlığı daha önemlidir; bunlar muayenede değerlendirilir.',
      },
      {
        q: 'İmplantlar özel bakım gerektirir mi?',
        a: 'Doğal dişler kadar günlük bakım gerektirirler; çoğu zaman ara yüz fırçası kullanımı da önerilir. Çevredeki diş eti ve kemiğin sağlıklı kalması için düzenli kontrol ve profesyonel temizlik de önemlidir.',
      },
    ],
  },

  veneers: {
    title: 'Lamina veneer',
    metaTitle: 'İstanbul’da Lamina Veneer | Dt. Elif Rayman',
    metaDescription:
      'İstanbul’da porselen ve kompozit lamina veneer: neleri değiştirebileceği, ne kadar diş hazırlığı gerekebileceği, kimlere uygun olabileceği ve bakımı.',
    lead:
      'Lamina veneer; dişlerin biçimini, rengini ya da oranlarını değiştirmek için ön yüzeylerine yapıştırılan ince porselen ya da kompozit katmanlardır.',
    overview: [
      'Lamina veneerler, renk değişikliği olan, kırılmış, aşınmış, hafif çapraşık ya da boyutları uyumsuz ön dişlerin görünümünü iyileştirmek için kullanılır. Porselen lamina veneerler diş laboratuvarında hazırlanır; renk değişimine karşı dirençleri ve doğal ışık geçirgenlikleriyle bilinirler. Kompozit veneerler ise doğrudan diş üzerinde, çoğu zaman tek seansta şekillendirilir; onarımları daha kolaydır ancak daha erken cila ya da yenileme gerektirebilirler.',
      'Veneere yer açmak ve doğal bir form elde etmek için dişin ön yüzeyinden çoğu zaman bir miktar mine dokusu aşındırılır. Bu miktar vakaya göre değişir ve bazen oldukça azdır; ancak mine dokusu kendini yenilemediği için bu işlem geri alınamaz. Bazı uygun durumlarda çok az aşındırma ya da hiç aşındırma gerekmeyebilir. Karar vermeden önce dişleriniz için ne planlandığı size ayrıntılı olarak anlatılır.',
      'Lamina veneer estetik bir tedavidir; çürük, diş eti hastalığı ya da kapanış sorunlarının tedavisinin yerini tutmaz, bunların önce ele alınması gerekir. Diş sıkma ya da gıcırdatma (bruksizm) veneerleri riske atabilir ve gece plağıyla kontrol altına alınması gerekebilir. Lamina veneerin size uygun olup olmadığı, hangi malzemenin tercih edileceği ve kaç seans gerektiği ancak klinik muayene sonrasında belirlenir.',
    ],
    suitableFor: [
      'Beyazlatmayla yeterince düzelmeyen renk değişiklikleri olanlar',
      'Ön dişlerinde kırık, aşınma ya da düzensizlik bulunanlar',
      'Ön dişleri arasında küçük aralıklar olanlar',
      'Hafif çapraşıklığı olan ve ortodontik tedavi düşünmeyenler',
      'Dişleri ve diş etleri sağlıklı, kapanışı dengeli olanlar',
    ],
    steps: [
      {
        title: 'Görüşme ve muayene',
        body: 'Dişleriniz, diş etleriniz, kapanışınız ve mevcut dolgularınız gerektiğinde röntgen eşliğinde incelenir. Neleri değiştirmek istediğinizi ve lamina veneerin mi yoksa daha koruyucu bir seçeneğin mi size uygun olduğunu konuşuruz.',
      },
      {
        title: 'Planlama ve önizleme',
        body: 'Biçim ve oranları planlamak için fotoğraf ve tarama alınır. Tasarımı önceden görüp üzerinde düzenleme yapabilmeniz için ağız içinde geçici bir mock-up denenebilir.',
      },
      {
        title: 'Diş hazırlığı',
        body: 'Porselen lamina veneerlerde genellikle mine dokusunun ince bir tabakası, gerekirse lokal anestezi altında şekillendirilir. Ardından tarama ya da ölçü alınır ve geçici veneerler yapılabilir.',
      },
      {
        title: 'Laboratuvar aşaması',
        body: 'Porselen veneerler, üzerinde anlaşılan tasarıma göre diş laboratuvarında hazırlanır. Kompozit veneerlerde malzeme doğrudan diş üzerinde şekillendirildiği için bu aşama yoktur.',
      },
      {
        title: 'Prova ve yapıştırma',
        body: 'Veneerler yapıştırılmadan önce uyum, biçim ve renk açısından kontrol edilir. Ardından kapanışınız değerlendirilir ve gerekli küçük ayarlamalar yapılır.',
      },
      {
        title: 'Kontrol',
        body: 'Kontrol randevusunda veneerlerin çevresindeki diş eti ve kapanışınız değerlendirilir. Diş sıkma ya da gıcırdatma varsa gece plağı önerilebilir.',
      },
    ],
    facts: [
      { label: 'Malzeme', value: 'Porselen veya kompozit' },
      { label: 'Seans sayısı', value: 'Porselende 2–3' },
      { label: 'Laboratuvar süresi', value: 'Çoğunlukla 1–2 hafta' },
      { label: 'Anestezi', value: 'Gerekirse lokal' },
    ],
    aftercare: [
      'Günde iki kez aşındırıcı olmayan bir diş macunuyla fırçalayın ve her gün diş aralarını temizleyin.',
      'Buz, kabuklu yemiş ya da kalem gibi sert cisimleri ısırmayın; dişlerinizi paket açmak gibi işler için kullanmayın.',
      'Diş sıkma ya da gıcırdatma için gece plağı önerildiyse düzenli olarak kullanın.',
      'Kompozit veneerler zamanla renk alabileceğinden koyu renkli içecekleri ve sigarayı sınırlayın.',
      'Veneerlerin çevresindeki diş etlerinin sağlığı için düzenli kontrol ve profesyonel temizliği sürdürün.',
      'Bir veneer kırılır, pürüzlü hissedilir ya da yerinden oynarsa vakit kaybetmeden klinikle iletişime geçin.',
    ],
    considerations: [
      'Gerektiğinde yapılan mine aşındırması geri alınamaz. Aşındırılan dişler genellikle her zaman bir tür kaplamaya ihtiyaç duyar.',
      'Lamina veneerler ömür boyu sürmez; zamanla onarım ya da yenileme gerekebilir. Kompozit, porselene göre genellikle daha fazla bakım ister.',
      'Diş sıkma, gıcırdatma ve bazı kapanış biçimleri kırılma ya da kopma riskini artırır.',
      'Çürük, diş eti hastalığı ve belirgin kapanış sorunları önce tedavi edilmelidir; lamina veneer bunları düzeltmez.',
      'Bazı durumlarda beyazlatma, bonding ya da ortodonti, daha az diş hazırlığıyla istenen değişikliği sağlayabilir.',
      'Uygunluk, malzeme seçimi ve seans sayısı ancak klinik muayene sonrasında belirlenir.',
    ],
    faqs: [
      {
        q: 'Porselen ve kompozit veneer arasındaki fark nedir?',
        a: 'Porselen veneerler laboratuvarda hazırlanır ve renk değişimine karşı genellikle dirençlidir. Kompozit veneerler doğrudan diş üzerinde şekillendirilir, onarımı daha kolaydır ve çoğu zaman daha az hazırlık gerektirir; ancak daha sık cila ya da yenileme gerekebilir.',
      },
      {
        q: 'Dişlerimin kesilmesi gerekir mi?',
        a: 'Veneerin doğal görünmesi ve kalın durmaması için çoğu zaman bir miktar mine dokusu aşındırılır. Bu miktar dişlerinize ve plana göre değişir; bazı durumlarda çok az ya da hiç aşındırma yapılmayabilir. Bu konu tedaviden önce sizinle konuşulur.',
      },
      {
        q: 'Lamina veneerler ne kadar dayanır?',
        a: 'Bu; malzemeye, kapanışınıza, alışkanlıklarınıza ve bakımına göre değişir. Tüm veneerler zamanla bakım ya da yenileme gerektirebilir.',
      },
      {
        q: 'Porselen lamina veneer için İstanbul’da ne kadar kalmam gerekir?',
        a: 'Porselen veneerler genellikle aralarında laboratuvar süresi bulunan en az iki randevu gerektirir; bu süre çoğu zaman bir ila iki hafta kadardır. Kesin takvimin, seyahatinizi planlamadan önce muayene sonrasında netleştirilmesi önerilir.',
      },
      {
        q: 'Veneerler sonradan beyazlatılabilir mi?',
        a: 'Porselen beyazlatmayla renk değiştirmez. Beyazlatma düşünüyorsanız, veneerlerin doğal dişlerinize uyumlu renkte hazırlanabilmesi için genellikle önce beyazlatma yapılır.',
      },
    ],
  },

  'preventive-care': {
    title: 'Koruyucu bakım',
    metaTitle: 'İstanbul’da Koruyucu Diş Bakımı | Dt. Elif Rayman',
    metaDescription:
      'İstanbul’da koruyucu diş bakımı: düzenli kontroller, profesyonel diş temizliği, florür, fissür örtücü ve dişlerinizi korumaya yardımcı günlük alışkanlıklar.',
    lead:
      'Koruyucu bakımın amacı, dişlerinizi ve diş etlerinizi sağlıklı tutmak ve sorunları henüz başlangıç aşamasındayken, çoğu zaman daha kolay ele alınabildiği dönemde fark etmektir.',
    overview: [
      'Diş çürüğü ve diş eti hastalığı gibi pek çok sorun yavaş gelişir ve başlangıçta hiçbir belirti vermeyebilir. Düzenli kontroller sayesinde hekiminiz erken belirtileri fark edebilir, mevcut dolgu ve restorasyonlarınızı takip edebilir ve ağız yapınıza ve yaşam tarzınıza uygun öneriler sunabilir.',
      'Profesyonel diş temizliği; diş fırçasının ulaşmakta zorlandığı, özellikle diş eti kenarı ve altındaki bölgelerde biriken plak ve diş taşını temizler. Risk durumunuza göre koruyucu bakım, mineyi güçlendirmek için florür uygulamasını ve en çok çocuk ve gençlerde, azı dişlerinin çiğneme yüzeyindeki oluklara uygulanan ince koruyucu bir kaplama olan fissür örtücüyü de içerebilir.',
      'Evde yaptıklarınız da en az bunlar kadar önemlidir: günde iki kez florürlü diş macunuyla fırçalamak, diş aralarını temizlemek, şekerli yiyecek ve içecekleri tüketme sıklığını azaltmak ve sigara içmemek. Kontrol ve temizlik için ne sıklıkla gelmeniz gerektiğine ise hekiminiz, ihtiyaçlarınızı ve muayene bulgularını değerlendirerek karar verir.',
    ],
    suitableFor: [
      'Her yaştan çocuk, genç ve yetişkin',
      'Uzun süredir diş kontrolüne gitmemiş olanlar',
      'Diş eti kanaması, hassasiyet ya da ağız kokusu yaşayanlar',
      'Takip edilmesi gereken dolgu, kron, implant ya da veneeri olanlar',
      'Sık atıştırma ya da ağız kuruluğu gibi nedenlerle çürük riski daha yüksek olanlar',
      'İstanbul’da bulundukları süre içinde kontrol ve temizlik yaptırmak isteyenler',
    ],
    steps: [
      {
        title: 'Görüşme ve muayene',
        body: 'Genel sağlık ve diş geçmişinizi, varsa şikâyetlerinizi konuşuruz. Dişleriniz, diş etleriniz, kapanışınız, ağız içi yumuşak dokularınız ve mevcut restorasyonlarınız incelenir.',
      },
      {
        title: 'Gerektiğinde röntgen',
        body: 'Diş aralarında ve diş eti altında, gözle görülemeyen sorunları değerlendirmek için röntgen alınabilir. Ne sıklıkla gerektiği kişisel risk durumunuza bağlıdır.',
      },
      {
        title: 'Profesyonel temizlik',
        body: 'Plak ve diş taşı el aletleri ve ultrasonik cihazlarla temizlenir; ardından yüzeydeki lekeleri gidermek için cila yapılır.',
      },
      {
        title: 'Koruyucu uygulamalar',
        body: 'Uygun durumlarda florür vernik uygulanabilir ya da azı dişlerinin oluklarına fissür örtücü yapılabilir.',
      },
      {
        title: 'Size özel öneriler',
        body: 'Fırçalama tekniği, diş arası temizliği, beslenme ve ağız sağlığınızı etkileyebilecek alışkanlıklar konusunda bilgilendirilirsiniz.',
      },
      {
        title: 'Kontrol aralığının belirlenmesi',
        body: 'Hekiminiz, diş eti sağlığınıza ve çürük riskinize göre bir sonraki kontrol zamanını önerir. Tedavi gerekiyorsa ayrı bir plan konuşulur.',
      },
    ],
    facts: [
      { label: 'Kontrol aralığı', value: 'Hekiminiz belirler' },
      { label: 'Temizlik seansı', value: 'Çoğunlukla 30–60 dakika' },
      { label: 'Anestezi', value: 'Nadiren gerekir' },
      { label: 'Yaş grubu', value: 'Çocuklar ve yetişkinler' },
    ],
    aftercare: [
      'Günde iki kez, yaklaşık iki dakika boyunca florürlü diş macunuyla fırçalayın.',
      'Günde bir kez diş ipi ya da ara yüz fırçasıyla diş aralarını temizleyin.',
      'Şekerli atıştırmalık ve içecekleri gün içine yaymak yerine öğün aralarıyla sınırlayın.',
      'Temizlik sonrasında bir miktar hassasiyet ya da diş eti duyarlılığı olağandır ve genellikle birkaç gün içinde geçer.',
      'Diş eti sağlığını ve iyileşmeyi olumsuz etkilediği için sigaradan uzak durun.',
      'Hekiminizin önerdiği aralıklarla kontrole gelin.',
    ],
    considerations: [
      'Koruyucu bakım sorun yaşama riskini azaltır, ancak tamamen ortadan kaldıramaz.',
      'Rutin diş temizliği, diş eti tedavisinden farklıdır. Diş eti hastalığı saptanırsa daha derin bir temizlik ve daha yakın takip gerekebilir.',
      'Fissür örtücüler zamanla aşınabilir ya da kopabilir; bu nedenle düzenli kontrollerde değerlendirilir.',
      'Florür önerileri yaşa ve risk durumuna göre değişir ve hekiminiz tarafından kişiye özel belirlenir.',
      'Uygun kontrol aralığı kişiden kişiye farklıdır ve muayene sonrasında belirlenir.',
    ],
    faqs: [
      {
        q: 'Ne sıklıkla diş kontrolüne gitmeliyim?',
        a: 'Herkese uyan tek bir aralık yoktur. Hekiminiz; diş eti sağlığınıza, çürük geçmişinize ve diğer kişisel etkenlere göre ne sıklıkla gelmeniz gerektiğini önerir.',
      },
      {
        q: 'Diş taşı temizliği mineye zarar verir mi?',
        a: 'Profesyonel temizlik, sağlıklı mineye zarar vermeden plak ve diş taşını uzaklaştırmak için yapılır. Özellikle diş taşı fazlaysa geçici bir hassasiyet görülebilir.',
      },
      {
        q: 'Fissür örtücü yalnızca çocuklar için mi?',
        a: 'Çoğunlukla çocuk ve gençlerde, azı dişleri sürdükten kısa süre sonra uygulanır. Ancak derin oluklara sahip ve çürüğü olmayan yetişkinlerde de değerlendirilebilir.',
      },
      {
        q: 'Fırçalarken diş etlerim kanıyor. O bölgeyi fırçalamayı bırakmalı mıyım?',
        a: 'Hayır. Kanama çoğu zaman plağın neden olduğu diş eti iltihabının bir işaretidir. Nazikçe fırçalamaya devam edin ve nedeninin anlaşılması için diş etlerinizi muayene ettirin.',
      },
      {
        q: 'İstanbul’a kısa bir ziyaret sırasında kontrol randevusu alabilir miyim?',
        a: 'Evet, kontrol ve temizlik çoğu zaman tek bir randevuda yapılabilir. Başka bir tedavi gerekirse, muayenenin ardından ayrıca planlanır.',
      },
    ],
  },
};

export const treatments: Record<'en' | 'tr', Record<TreatmentSlug, TreatmentContent>> = { en, tr };
