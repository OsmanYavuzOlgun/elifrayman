import { inLocale } from '@/i18n/server';
import type { Locale } from '@/i18n/config';
export type LegalSection = { heading: string; body: string[]; list?: string[] };
export type LegalDoc = {
  title: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legal: Record<'en' | 'tr', { privacy: LegalDoc; cookies: LegalDoc }> = {
  en: {
    privacy: {
      title: "Privacy Notice",
      metaDescription:
        "How Dt. Elif Rayman processes personal data on www.elifrayman.com: information notice under Turkish Law No. 6698 (KVKK) and privacy policy for visitors, including enquiries sent via WhatsApp.",
      updated: "28 November 2026",
      intro:
        "This notice explains which personal data are processed when you visit www.elifrayman.com or contact Dt. Elif Rayman through it, why and on what legal basis they are processed, who receives them and what rights you have. It is provided in fulfilment of the duty to inform under Article 10 of the Law No. 6698 on the Protection of Personal Data (“KVKK”), as amended by Law No. 7499, and also sets out the general rights available to visitors from the European Union. The website is deliberately simple: it has no user accounts, no newsletter, no analytics, no advertising or tracking cookies, no profiling and no automated decision-making.",
      sections: [
        {
          heading: "1. Data controller",
          body: [
            "The data controller for the personal data processed through this website is Dt. Elif Rayman, dentist.",
            "Correspondence address: Suadiye Mahallesi, Bağdat Caddesi 404, Mehmet Dural Apt. No:5, 34740 Kadıköy/İstanbul, Türkiye (the address of Vividenta Dental Clinic, where Dt. Elif Rayman practises). Email: elifrayman@gmail.com. Phone and WhatsApp: +90 554 186 60 66. Website: www.elifrayman.com.",
            "Vividenta Dental Clinic is a separate entity. If you become a patient at the clinic, the processing carried out by the clinic itself (for example appointment management, patient records and invoicing) is governed by the clinic's own privacy notices.",
          ],
        },
        {
          heading: "2. Personal data we process",
          body: [
            "Depending on how you use the website, the following categories of personal data may be processed:",
          ],
          list: [
            "Identity and contact data: your name, surname and, if you choose to give it, your phone number; your email address if you write to us by email.",
            "Location and preference data: your country and city, your preferred language and preferred contact method.",
            "Enquiry content: the treatment you are interested in (or your own description), your answers to treatment-related questions (such as your concerns, the approximate number of teeth involved, whether you have had previous treatment and, for international patients, your planned travel dates) and any free-text message.",
            "Health data: treatment-related answers and messages may reveal information about your oral and dental health, which is a special category of personal data.",
            "Technical data: when you load any page, the hosting provider processes technical log data such as your IP address, browser and device information (user agent), the requested page and the time of the request.",
            "Preference settings: your language choice (stored in the lang cookie) and your light or dark theme choice (stored only in your browser's local storage). Details are given in the Cookie Policy.",
          ],
        },
        {
          heading: "3. How the enquiry form and WhatsApp work",
          body: [
            "The enquiry form on the contact page does not store your answers and does not send them to any server operated for this website. When you press send, your browser composes a message from your answers and opens WhatsApp with that text pre-filled. Nothing is transmitted until you yourself send the message in WhatsApp. The quick WhatsApp message composer on the website works in the same way.",
            "Because your treatment-related answers may count as health data, the form asks you to tick an explicit consent box before the message can be prepared. You are free not to give this consent; in that case you can still contact us by phone or email and share only what you wish.",
            "Messages you send via WhatsApp are carried by WhatsApp, a service of Meta, and are also subject to WhatsApp's own terms and privacy policy. Email links on the website simply open your own email application; your email is then delivered by your and our email service providers.",
            "Once your message reaches us, it is processed by Dt. Elif Rayman to answer your enquiry.",
          ],
        },
        {
          heading: "4. Purposes and legal grounds of processing",
          body: [
            "Personal data are processed in line with the general principles in Article 4 of the KVKK: lawfully and fairly, accurately and where necessary kept up to date, for specified, explicit and legitimate purposes, in a manner relevant, limited and proportionate to those purposes, and only for as long as necessary. They are processed for the following purposes and on the following legal grounds under Article 5 of the KVKK:",
          ],
          list: [
            "Answering your enquiry, giving preliminary information about treatment options and, if you wish, arranging an examination or treatment plan: processing is necessary for steps taken at your request prior to entering into a contract and for the establishment or performance of a contract (Article 5(2)(c)); for health data, see section 5.",
            "Communicating with you in your preferred language and through your preferred channel: legitimate interest (Article 5(2)(f)), as it is necessary to respond to you effectively without overriding your fundamental rights and freedoms.",
            "Operating the website securely, delivering pages and preventing abuse (technical log data processed by the hosting provider): legitimate interest (Article 5(2)(f)).",
            "Remembering your language and theme choices: legitimate interest (Article 5(2)(f)) in providing the website in the way you have asked for.",
            "Displaying the Google map only when you request it: your choice to load the map; data are then processed by Google as described in the Cookie Policy.",
            "Complying with legal obligations and responding to requests from authorised public bodies: processing is expressly provided for by law or necessary to comply with a legal obligation (Article 5(2)(a) and (ç)).",
            "Establishing, exercising or defending legal claims: processing is necessary for the establishment, exercise or protection of a right (Article 5(2)(e)).",
          ],
        },
        {
          heading: "5. Health data",
          body: [
            "Data concerning health are special categories of personal data under Article 6 of the KVKK. As amended by Law No. 7499, Article 6 permits special categories of personal data to be processed with the explicit consent of the data subject, and permits health data to be processed without explicit consent by persons under a duty of confidentiality for purposes such as the protection of public health, preventive medicine, medical diagnosis, treatment and care services.",
            "On the website, your explicit consent is requested before treatment-related details are prepared for sending. If you become a patient, health data needed for your diagnosis and treatment are processed by Dt. Elif Rayman as a dentist under a statutory duty of professional confidentiality. Measures appropriate to special categories of personal data are applied.",
            "You may withdraw your explicit consent at any time by contacting us at elifrayman@gmail.com. Withdrawal takes effect for the future and does not affect the lawfulness of processing carried out before it, nor processing that rests on another legal ground.",
          ],
        },
        {
          heading: "6. Recipients and transfers abroad",
          body: [
            "Your personal data are not sold and are not shared for marketing purposes. They may be transferred, within the limits of Articles 8 and 9 of the KVKK and only to the extent necessary, to the following recipients:",
          ],
          list: [
            "WhatsApp (Meta): when you choose to contact us via WhatsApp, your message is transmitted and stored by WhatsApp, whose servers may be located outside Türkiye.",
            "Vercel Inc. (hosting provider): processes technical log data in order to deliver the website and keep it secure; its servers may be located outside Türkiye.",
            "Google: only if you click “Load map”, the embedded Google Map is loaded from Google, which then receives technical data such as your IP address and may set its own cookies.",
            "Your and our email service providers, when you contact us by email.",
            "Authorised public institutions and courts, where required by law.",
          ],
        },
        {
          heading: "7. Transfers abroad",
          body: [
            "Because some of these service providers may store or process data outside Türkiye, using them can involve a transfer of personal data abroad. Under Article 9 of the KVKK as amended by Law No. 7499, personal data may be transferred abroad where an adequacy decision exists for the country or sector concerned; in the absence of such a decision, where appropriate safeguards such as standard contracts are provided; and, in the absence of both, only in limited incidental cases, including with the explicit consent of the data subject for an occasional transfer after being informed of the possible risks.",
            "Transfers connected with this website are carried out within this framework. In particular, using WhatsApp, email or the Google map is your own choice for the specific occasion; these services are operated by international providers and the level of protection in the countries where their servers are located may differ from that in Türkiye.",
          ],
        },
        {
          heading: "8. Retention period",
          body: [
            "Enquiry messages are kept only for as long as necessary to answer them. If a treatment relationship follows, the related data are kept for the periods required by health legislation.",
            "Enquiries that do not lead to treatment are deleted at the latest 2 years after the last contact. Personal data whose retention period has expired, or whose processing ground has ceased to exist, are erased, destroyed or anonymised.",
            "Technical log data are kept by the hosting provider for a limited period in line with its own security and operational practices. The lang cookie expires after 1 year; the theme setting remains in your browser until you delete it.",
          ],
        },
        {
          heading: "9. Security",
          body: [
            "Reasonable technical and organisational measures are taken to protect personal data against unlawful access, loss and misuse. The website is served over an encrypted connection, the enquiry form does not store your answers on any server, and fonts are hosted on the website itself so that no request is made to Google Fonts.",
            "No transmission over the internet can be guaranteed to be completely secure. Please do not send detailed medical records, X-rays or identity documents through WhatsApp or email unless you are specifically asked to do so.",
          ],
        },
        {
          heading: "10. Children",
          body: [
            "The website is not directed at persons under the age of 18. If an enquiry concerns a child, we ask that a parent or legal guardian contact us on the child's behalf.",
          ],
        },
        {
          heading: "11. Your rights under Article 11 of the KVKK",
          body: ["As a data subject, you have the right to:"],
          list: [
            "learn whether your personal data are processed;",
            "request information about the processing if your personal data have been processed;",
            "learn the purpose of the processing and whether your data are used in accordance with that purpose;",
            "know the third parties in Türkiye or abroad to whom your personal data are transferred;",
            "request the rectification of incomplete or inaccurate personal data;",
            "request the erasure or destruction of your personal data under the conditions set out in Article 7 of the KVKK;",
            "request that the rectification, erasure or destruction be notified to the third parties to whom your personal data have been transferred;",
            "object to a result that is to your detriment arising from the analysis of your data exclusively by automated systems;",
            "claim compensation for damage suffered as a result of the unlawful processing of your personal data.",
          ],
        },
        {
          heading: "12. How to exercise your rights and how to complain",
          body: [
            "You can submit your request in writing to the correspondence address above or by email to elifrayman@gmail.com, under Article 13 of the KVKK. Please state your name, surname, contact details and a clear description of your request; we may ask for information needed to confirm your identity before disclosing any personal data.",
            "Your request will be answered free of charge as soon as possible and within 30 days at the latest. A fee may be charged only if the process requires an additional cost, in accordance with the tariff set by the Personal Data Protection Board.",
            "If your request is refused, the answer is insufficient or no answer is given in time, you may lodge a complaint with the Personal Data Protection Board (KVKK Kurulu) through kvkk.gov.tr within 30 days of learning of the answer and, in any case, within 60 days of the date of your application.",
          ],
        },
        {
          heading: "13. Visitors from the European Union",
          body: [
            "If you are in the European Union or the European Economic Area, the General Data Protection Regulation (GDPR) may also apply to the processing of your personal data. In that case, and subject to its conditions, you have the right to access your personal data, to have them rectified or erased, to restrict their processing, to receive them in a portable format, to object to processing based on legitimate interests, and to withdraw your consent at any time with effect for the future.",
            "You also have the right to lodge a complaint with the data protection supervisory authority in the country where you live or work. You can exercise these rights by writing to elifrayman@gmail.com.",
          ],
        },
        {
          heading: "14. Changes to this notice",
          body: [
            "This notice may be updated if the website, the services used or the applicable law changes. The current version is always published on this page, with the date of the last update shown at the top. For any question about this notice, please write to elifrayman@gmail.com.",
          ],
        },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      metaDescription:
        "The cookies and browser storage used on www.elifrayman.com: one functional language cookie, a locally stored theme setting and Google Maps cookies only after you load the map.",
      updated: "28 November 2026",
      intro:
        "This policy explains which cookies and similar technologies are used on www.elifrayman.com, the website of Dt. Elif Rayman, and how you can control them. In short: the website uses one functional first-party cookie and one local storage entry to remember your preferences. It uses no analytics, advertising or tracking cookies. Third-party cookies from Google can appear only if you actively choose to load the map.",
      sections: [
        {
          heading: "1. What are cookies and local storage?",
          body: [
            "Cookies are small text files that a website stores in your browser and that are sent back to the website on later visits. Local storage is a similar browser feature that keeps small pieces of information on your device; unlike cookies, it is not sent to the server automatically.",
            "Cookies can be first-party (set by the website you are visiting) or third-party (set by another service embedded in the page). They can be session cookies, deleted when you close the browser, or persistent cookies, kept for a set period.",
          ],
        },
        {
          heading: "2. Cookies and storage we use",
          body: ["The website uses only the following items:"],
          list: [
            "lang. Provider: www.elifrayman.com (first-party cookie). Purpose: remembers the language you chose, so that the home address opens in that language on your next visit. Duration: 1 year. Type: functional.",
            "theme. Provider: www.elifrayman.com (browser local storage). Purpose: remembers whether you chose the light or dark appearance. It is stored only on your device and is not sent to the server. Duration: until you delete it. Type: functional.",
          ],
        },
        {
          heading: "3. What we do not use",
          body: [
            "The website does not use analytics, statistics, advertising, social media or tracking cookies, and does not create profiles of visitors. Session storage is not used.",
            "Fonts are hosted on the website itself, so no request is made to Google Fonts. The enquiry form does not place cookies: it composes a message in your browser and opens WhatsApp, and nothing is sent until you send the message yourself.",
          ],
        },
        {
          heading: "4. Google Maps",
          body: [
            "The clinic and contact pages contain a Google map that is not loaded automatically. Until you click “Load map”, no connection is made to Google for the map.",
            "If you click “Load map”, the map is loaded from Google. Google then receives technical data such as your IP address and browser information and may set its own cookies in your browser. These cookies are controlled by Google and are governed by Google's own privacy and cookie policies. If you prefer not to load the map, you can use the written address on the page instead.",
          ],
        },
        {
          heading: "5. Why there is no cookie banner",
          body: [
            "The lang cookie and the theme setting are strictly functional first-party items: they only remember choices you have made yourself and are not used to track you or for advertising. For this reason the website does not show a cookie consent banner.",
            "The only third-party cookies that can appear are those of Google, and they appear only after you actively choose to load the map. That click is your decision to load the map for that occasion.",
          ],
        },
        {
          heading: "6. How to delete or block cookies and local storage",
          body: [
            "You can delete or block cookies and clear local storage at any time in your browser settings, usually under “Privacy”, “Site data” or “Cookies and site data”. In most browsers you can clear the data for www.elifrayman.com alone. Deleting site data removes both the lang cookie and the theme setting.",
            "If you block or delete these items, the website will still work: it will simply not remember your language or theme choice, and the home address will open in the language suggested by your browser settings.",
          ],
        },
        {
          heading: "7. Changes and contact",
          body: [
            "This policy may be updated if the cookies or storage used on the website change. The current version is always published on this page, with the date of the last update shown at the top.",
            "For more information on how personal data are processed, please read the Privacy Notice. For any question, write to elifrayman@gmail.com.",
          ],
        },
      ],
    },
  },
  tr: {
    privacy: {
      title: "Kişisel Verilerin Korunması ve Gizlilik Aydınlatma Metni",
      metaDescription:
        "Dt. Elif Rayman'ın www.elifrayman.com üzerinden işlediği kişisel verilere ilişkin 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki aydınlatma metni ve gizlilik politikası.",
      updated: "28 Kasım 2026",
      intro:
        "Bu aydınlatma metni, www.elifrayman.com internet sitesini ziyaret ettiğinizde veya site aracılığıyla Dt. Elif Rayman ile iletişime geçtiğinizde hangi kişisel verilerinizin, hangi amaçlarla ve hangi hukuki sebeplere dayanılarak işlendiğini, kimlere aktarılabileceğini ve sahip olduğunuz hakları açıklamaktadır. Metin, 7499 sayılı Kanun ile değişik 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (“KVKK”) 10. maddesinde düzenlenen aydınlatma yükümlülüğü kapsamında hazırlanmıştır. Site bilinçli olarak sade tutulmuştur: üyelik sistemi, bülten, analiz aracı, reklam veya takip çerezi, profilleme ve otomatik karar alma bulunmamaktadır.",
      sections: [
        {
          heading: "1. Veri sorumlusu",
          body: [
            "Bu internet sitesi aracılığıyla işlenen kişisel verilerin veri sorumlusu diş hekimi Dt. Elif Rayman'dır.",
            "Yazışma adresi: Suadiye Mahallesi, Bağdat Caddesi 404, Mehmet Dural Apt. No:5, 34740 Kadıköy/İstanbul, Türkiye (Dt. Elif Rayman'ın mesleğini icra ettiği Vividenta Dental Clinic'in adresi). E-posta: elifrayman@gmail.com. Telefon ve WhatsApp: +90 554 186 60 66. İnternet sitesi: www.elifrayman.com.",
            "Vividenta Dental Clinic ayrı bir kuruluştur. Klinikte hasta olmanız hâlinde, kliniğin kendi yürüttüğü veri işleme faaliyetleri (örneğin randevu yönetimi, hasta kayıtları ve faturalandırma) kliniğin kendi aydınlatma metinlerine tabidir.",
          ],
        },
        {
          heading: "2. İşlenen kişisel veriler",
          body: [
            "Siteyi kullanma şeklinize bağlı olarak aşağıdaki kişisel veri kategorileri işlenebilir:",
          ],
          list: [
            "Kimlik ve iletişim verileri: adınız, soyadınız ve paylaşmayı tercih etmeniz hâlinde telefon numaranız; bize e-posta ile yazmanız hâlinde e-posta adresiniz.",
            "Konum ve tercih verileri: ülkeniz ve şehriniz, tercih ettiğiniz dil ve iletişim yöntemi.",
            "Talep içeriği: ilgilendiğiniz tedavi (veya kendi açıklamanız), tedaviye ilişkin sorulara verdiğiniz yanıtlar (şikâyetleriniz, ilgili yaklaşık diş sayısı, daha önce tedavi görüp görmediğiniz ve yurt dışından gelen hastalar için planlanan seyahat tarihleri gibi) ve serbest metin olarak yazdığınız mesaj.",
            "Sağlık verileri: tedaviye ilişkin yanıtlarınız ve mesajlarınız ağız ve diş sağlığınıza dair bilgi içerebilir; bu bilgiler özel nitelikli kişisel veri niteliğindedir.",
            "Teknik veriler: herhangi bir sayfayı açtığınızda barındırma hizmeti sağlayıcısı IP adresiniz, tarayıcı ve cihaz bilginiz (user agent), talep edilen sayfa ve talebin zamanı gibi teknik kayıt (log) verilerini işler.",
            "Tercih ayarları: dil tercihiniz (lang çerezinde) ve açık veya koyu tema tercihiniz (yalnızca tarayıcınızın yerel depolama alanında). Ayrıntılar Çerez Politikası'nda yer almaktadır.",
          ],
        },
        {
          heading: "3. Ön görüşme formu ve WhatsApp nasıl çalışır?",
          body: [
            "İletişim sayfasındaki ön görüşme formu yanıtlarınızı saklamaz ve bu site için işletilen herhangi bir sunucuya göndermez. Gönder düğmesine bastığınızda tarayıcınız yanıtlarınızdan bir mesaj oluşturur ve bu metin önceden doldurulmuş olarak WhatsApp'ı açar. Mesajı WhatsApp'ta bizzat siz gönderene kadar hiçbir veri iletilmez. Sitedeki hızlı WhatsApp mesajı oluşturucusu da aynı şekilde çalışır.",
            "Tedaviye ilişkin yanıtlarınız sağlık verisi sayılabileceğinden, form mesaj hazırlanmadan önce açık rıza kutusunu işaretlemenizi ister. Bu rızayı vermek zorunda değilsiniz; vermemeniz hâlinde bize telefon veya e-posta ile ulaşabilir ve yalnızca dilediğiniz bilgileri paylaşabilirsiniz.",
            "WhatsApp üzerinden gönderdiğiniz mesajlar Meta'ya ait bir hizmet olan WhatsApp tarafından iletilir ve WhatsApp'ın kendi kullanım koşulları ile gizlilik politikasına da tabidir. Sitedeki e-posta bağlantıları yalnızca kendi e-posta uygulamanızı açar; e-postanız sizin ve bizim e-posta hizmet sağlayıcılarımız aracılığıyla iletilir.",
            "Mesajınız bize ulaştıktan sonra talebinizi yanıtlamak amacıyla Dt. Elif Rayman tarafından işlenir.",
          ],
        },
        {
          heading: "4. İşleme amaçları ve hukuki sebepler",
          body: [
            "Kişisel veriler KVKK'nın 4. maddesindeki genel ilkelere uygun olarak; hukuka ve dürüstlük kurallarına uygun, doğru ve gerektiğinde güncel, belirli, açık ve meşru amaçlar için, bu amaçlarla bağlantılı, sınırlı ve ölçülü biçimde ve yalnızca gerekli olan süre boyunca işlenir. Kişisel verileriniz aşağıdaki amaçlarla ve KVKK'nın 5. maddesinde yer alan şu hukuki sebeplere dayanılarak işlenir:",
          ],
          list: [
            "Talebinizi yanıtlamak, tedavi seçenekleri hakkında ön bilgi vermek ve dilerseniz muayene veya tedavi planı oluşturmak: bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması kaydıyla, sözleşmenin taraflarına ait kişisel verilerin işlenmesinin gerekli olması (m. 5/2-c); sağlık verileri için 5. bölüme bakınız.",
            "Sizinle tercih ettiğiniz dilde ve kanaldan iletişim kurmak: temel hak ve özgürlüklerinize zarar vermemek kaydıyla veri sorumlusunun meşru menfaatleri için veri işlenmesinin zorunlu olması (m. 5/2-f).",
            "Sitenin güvenli şekilde işletilmesi, sayfaların sunulması ve kötüye kullanımın önlenmesi (barındırma hizmeti sağlayıcısının işlediği teknik kayıt verileri): meşru menfaat (m. 5/2-f).",
            "Dil ve tema tercihlerinizin hatırlanması: siteyi talep ettiğiniz şekilde sunmaya yönelik meşru menfaat (m. 5/2-f).",
            "Google haritasının yalnızca talep etmeniz hâlinde gösterilmesi: haritayı yükleme yönündeki kendi tercihiniz; bu durumda veriler Çerez Politikası'nda açıklandığı şekilde Google tarafından işlenir.",
            "Hukuki yükümlülüklerin yerine getirilmesi ve yetkili kamu kurumlarının taleplerinin karşılanması: kanunlarda açıkça öngörülmesi ve veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması (m. 5/2-a ve ç).",
            "Hukuki taleplerin tespiti, kullanılması veya savunulması: bir hakkın tesisi, kullanılması veya korunması için veri işlemenin zorunlu olması (m. 5/2-e).",
          ],
        },
        {
          heading: "5. Sağlık verileri",
          body: [
            "Sağlığa ilişkin veriler, KVKK'nın 6. maddesi uyarınca özel nitelikli kişisel verilerdir. 7499 sayılı Kanun ile yapılan değişiklik sonrasında 6. madde, özel nitelikli kişisel verilerin ilgili kişinin açık rızasıyla işlenebileceğini; sağlık verilerinin ise kamu sağlığının korunması, koruyucu hekimlik, tıbbi teşhis, tedavi ve bakım hizmetlerinin yürütülmesi gibi amaçlarla sır saklama yükümlülüğü altındaki kişiler tarafından açık rıza aranmaksızın işlenebileceğini düzenlemektedir.",
            "Sitede, tedaviye ilişkin ayrıntılar gönderilmek üzere hazırlanmadan önce açık rızanız alınır. Hasta olmanız hâlinde, teşhis ve tedaviniz için gerekli sağlık verileri, yasal meslek sırrı yükümlülüğü altındaki diş hekimi sıfatıyla Dt. Elif Rayman tarafından işlenir. Özel nitelikli kişisel verilere uygun önlemler uygulanır.",
            "Açık rızanızı dilediğiniz zaman elifrayman@gmail.com adresine yazarak geri alabilirsiniz. Geri alma ileriye dönük olarak hüküm doğurur; geri almadan önce gerçekleştirilen işlemenin ve başka bir hukuki sebebe dayanan işlemenin hukuka uygunluğunu etkilemez.",
          ],
        },
        {
          heading: "6. Kişisel verilerin aktarıldığı taraflar",
          body: [
            "Kişisel verileriniz satılmaz ve pazarlama amacıyla paylaşılmaz. Verileriniz KVKK'nın 8. ve 9. maddelerinde öngörülen sınırlar içinde ve yalnızca gerekli olduğu ölçüde aşağıdaki alıcılara aktarılabilir:",
          ],
          list: [
            "WhatsApp (Meta): bizimle WhatsApp üzerinden iletişime geçmeyi tercih etmeniz hâlinde mesajınız, sunucuları Türkiye dışında bulunabilen WhatsApp tarafından iletilir ve saklanır.",
            "Vercel Inc. (barındırma hizmeti sağlayıcısı): siteyi sunmak ve güvenliğini sağlamak amacıyla teknik kayıt verilerini işler; sunucuları Türkiye dışında bulunabilir.",
            "Google: yalnızca “Haritayı yükle” düğmesine tıklamanız hâlinde gömülü Google Haritası Google'dan yüklenir; Google bu durumda IP adresiniz gibi teknik verileri alır ve kendi çerezlerini yerleştirebilir.",
            "Bizimle e-posta ile iletişime geçmeniz hâlinde sizin ve bizim e-posta hizmet sağlayıcılarımız.",
            "Kanunen yetkili kamu kurum ve kuruluşları ile mahkemeler, hukuken gerekli olduğu durumlarda.",
          ],
        },
        {
          heading: "7. Yurt dışına aktarım",
          body: [
            "Bu hizmet sağlayıcılardan bazıları verileri Türkiye dışında saklayabildiği veya işleyebildiği için, bu hizmetlerin kullanılması kişisel verilerin yurt dışına aktarılması sonucunu doğurabilir. 7499 sayılı Kanun ile değişik KVKK'nın 9. maddesine göre kişisel veriler; ilgili ülke veya sektör hakkında yeterlilik kararı bulunması hâlinde, yeterlilik kararı bulunmaması hâlinde standart sözleşme gibi uygun güvencelerden birinin sağlanması kaydıyla, her ikisinin de bulunmaması hâlinde ise yalnızca arızi nitelikteki sınırlı istisnai durumlarda, bu kapsamda olası riskler hakkında bilgilendirilmiş olması kaydıyla ilgili kişinin açık rızasıyla yurt dışına aktarılabilir.",
            "Bu siteyle bağlantılı aktarımlar bu çerçeve içinde gerçekleştirilir. Özellikle WhatsApp, e-posta veya Google haritasını kullanmak, ilgili seferle sınırlı olarak sizin tercihinizdir; bu hizmetler uluslararası sağlayıcılar tarafından işletilmektedir ve sunucularının bulunduğu ülkelerdeki koruma düzeyi Türkiye'dekinden farklı olabilir.",
          ],
        },
        {
          heading: "8. Saklama süresi",
          body: [
            "Talep mesajları yalnızca yanıtlanmaları için gerekli olan süre boyunca saklanır. Bir tedavi ilişkisi kurulması hâlinde ilgili veriler sağlık mevzuatının öngördüğü süreler boyunca saklanır.",
            "Tedaviyle sonuçlanmayan talepler en geç son iletişim tarihinden itibaren 2 yıl içinde silinir. Saklama süresi sona eren veya işlenme şartları ortadan kalkan kişisel veriler silinir, yok edilir veya anonim hâle getirilir.",
            "Teknik kayıt verileri barındırma hizmeti sağlayıcısı tarafından kendi güvenlik ve işletim uygulamalarına uygun olarak sınırlı bir süre saklanır. lang çerezinin süresi 1 yıl sonra dolar; tema ayarı ise siz silene kadar tarayıcınızda kalır.",
          ],
        },
        {
          heading: "9. Veri güvenliği",
          body: [
            "Kişisel verilerin hukuka aykırı erişime, kayba ve kötüye kullanıma karşı korunması için makul teknik ve idari tedbirler alınmaktadır. Site şifreli bağlantı üzerinden sunulur, ön görüşme formu yanıtlarınızı herhangi bir sunucuda saklamaz ve yazı tipleri sitenin kendi sunucusunda barındırıldığından Google Fonts'a herhangi bir istek gönderilmez.",
            "İnternet üzerinden yapılan hiçbir iletimin tamamen güvenli olduğu garanti edilemez. Bu nedenle, özellikle talep edilmedikçe ayrıntılı tıbbi kayıtlarınızı, röntgenlerinizi veya kimlik belgelerinizi WhatsApp ya da e-posta yoluyla göndermemenizi rica ederiz.",
          ],
        },
        {
          heading: "10. Çocuklar",
          body: [
            "Site 18 yaşından küçük kişilere yönelik değildir. Bir talebin çocukla ilgili olması hâlinde, çocuk adına ebeveyninin veya yasal temsilcisinin bizimle iletişime geçmesini rica ederiz.",
          ],
        },
        {
          heading: "11. KVKK'nın 11. maddesi kapsamındaki haklarınız",
          body: ["İlgili kişi olarak aşağıdaki haklara sahipsiniz:"],
          list: [
            "kişisel verilerinizin işlenip işlenmediğini öğrenme;",
            "kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme;",
            "kişisel verilerinizin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme;",
            "yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme;",
            "kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme;",
            "KVKK'nın 7. maddesinde öngörülen şartlar çerçevesinde kişisel verilerinizin silinmesini veya yok edilmesini isteme;",
            "düzeltme, silme veya yok etme işlemlerinin kişisel verilerinizin aktarıldığı üçüncü kişilere bildirilmesini isteme;",
            "işlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme;",
            "kişisel verilerinizin kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.",
          ],
        },
        {
          heading: "12. Başvuru ve şikâyet yolları",
          body: [
            "KVKK'nın 13. maddesi uyarınca taleplerinizi yukarıdaki yazışma adresine yazılı olarak veya elifrayman@gmail.com adresine e-posta ile iletebilirsiniz. Başvurunuzda adınızı, soyadınızı, iletişim bilgilerinizi ve talebinizi açıkça belirtmenizi rica ederiz; kişisel verileri paylaşmadan önce kimliğinizi doğrulamak için gerekli bilgileri talep edebiliriz.",
            "Başvurunuz talebin niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde, yalnızca Kişisel Verileri Koruma Kurulu tarafından belirlenen tarifedeki ücret alınabilir.",
            "Başvurunuzun reddedilmesi, verilen cevabı yetersiz bulmanız veya süresinde cevap verilmemesi hâllerinde; cevabı öğrendiğiniz tarihten itibaren 30 gün ve her hâlde başvuru tarihinden itibaren 60 gün içinde kvkk.gov.tr üzerinden Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.",
            "Avrupa Birliği'nde veya Avrupa Ekonomik Alanı'nda bulunan ziyaretçiler, ayrıca Genel Veri Koruma Tüzüğü (GDPR) kapsamındaki haklarını da elifrayman@gmail.com adresine yazarak kullanabilir.",
          ],
        },
        {
          heading: "13. Değişiklikler ve iletişim",
          body: [
            "Bu aydınlatma metni; sitede, kullanılan hizmetlerde veya ilgili mevzuatta değişiklik olması hâlinde güncellenebilir. Güncel metin her zaman bu sayfada yayımlanır ve son güncelleme tarihi sayfanın başında yer alır. Bu metinle ilgili her türlü sorunuz için elifrayman@gmail.com adresine yazabilirsiniz.",
          ],
        },
      ],
    },
    cookies: {
      title: "Çerez Politikası",
      metaDescription:
        "www.elifrayman.com'da kullanılan çerezler ve tarayıcı depolama alanı: tek bir işlevsel dil çerezi, cihazınızda saklanan tema ayarı ve yalnızca haritayı yüklemeniz hâlinde Google Haritalar çerezleri.",
      updated: "28 Kasım 2026",
      intro:
        "Bu politika, Dt. Elif Rayman'ın internet sitesi www.elifrayman.com'da hangi çerezlerin ve benzeri teknolojilerin kullanıldığını ve bunları nasıl kontrol edebileceğinizi açıklar. Kısaca: site, tercihlerinizi hatırlamak için yalnızca bir işlevsel birinci taraf çerez ve bir yerel depolama kaydı kullanır. Analiz, reklam veya takip çerezi kullanılmaz. Google'a ait üçüncü taraf çerezler, ancak haritayı yüklemeyi bizzat tercih etmeniz hâlinde ortaya çıkabilir.",
      sections: [
        {
          heading: "1. Çerez ve yerel depolama nedir?",
          body: [
            "Çerezler, bir internet sitesinin tarayıcınıza kaydettiği ve sonraki ziyaretlerinizde siteye geri gönderilen küçük metin dosyalarıdır. Yerel depolama (localStorage) ise cihazınızda küçük bilgi parçalarını saklayan benzer bir tarayıcı özelliğidir; çerezlerden farklı olarak sunucuya otomatik olarak gönderilmez.",
            "Çerezler birinci taraf (ziyaret ettiğiniz site tarafından yerleştirilen) veya üçüncü taraf (sayfaya gömülü başka bir hizmet tarafından yerleştirilen) olabilir. Ayrıca tarayıcı kapatıldığında silinen oturum çerezleri veya belirli bir süre saklanan kalıcı çerezler olarak ayrılırlar.",
          ],
        },
        {
          heading: "2. Kullandığımız çerezler ve depolama",
          body: ["Sitede yalnızca aşağıdaki öğeler kullanılmaktadır:"],
          list: [
            "lang. Sağlayıcı: www.elifrayman.com (birinci taraf çerez). Amaç: seçtiğiniz dili hatırlar; böylece bir sonraki ziyaretinizde ana adres bu dilde açılır. Süre: 1 yıl. Tür: işlevsel.",
            "theme. Sağlayıcı: www.elifrayman.com (tarayıcı yerel depolama alanı). Amaç: açık veya koyu görünümü seçip seçmediğinizi hatırlar. Yalnızca cihazınızda saklanır ve sunucuya gönderilmez. Süre: siz silene kadar. Tür: işlevsel.",
          ],
        },
        {
          heading: "3. Kullanmadıklarımız",
          body: [
            "Sitede analiz, istatistik, reklam, sosyal medya veya takip çerezi kullanılmaz ve ziyaretçilerin profili oluşturulmaz. Oturum depolama alanı (sessionStorage) kullanılmaz.",
            "Yazı tipleri sitenin kendi sunucusunda barındırıldığından Google Fonts'a herhangi bir istek gönderilmez. Ön görüşme formu çerez yerleştirmez: mesajı tarayıcınızda oluşturur ve WhatsApp'ı açar; mesajı bizzat siz gönderene kadar hiçbir şey iletilmez.",
          ],
        },
        {
          heading: "4. Google Haritalar",
          body: [
            "Klinik ve iletişim sayfalarında otomatik olarak yüklenmeyen bir Google haritası bulunmaktadır. “Haritayı yükle” düğmesine tıklayana kadar harita için Google ile herhangi bir bağlantı kurulmaz.",
            "“Haritayı yükle” düğmesine tıklamanız hâlinde harita Google'dan yüklenir. Bu durumda Google, IP adresiniz ve tarayıcı bilgileriniz gibi teknik verileri alır ve tarayıcınıza kendi çerezlerini yerleştirebilir. Bu çerezler Google'ın kontrolündedir ve Google'ın kendi gizlilik ve çerez politikalarına tabidir. Haritayı yüklemek istemezseniz sayfadaki yazılı adresi kullanabilirsiniz.",
          ],
        },
        {
          heading: "5. Neden çerez bildirimi gösterilmiyor?",
          body: [
            "lang çerezi ve tema ayarı, yalnızca sizin yaptığınız seçimleri hatırlayan, kesinlikle işlevsel nitelikteki birinci taraf öğelerdir; sizi takip etmek veya reklam amacıyla kullanılmazlar. Bu nedenle sitede çerez onay bildirimi gösterilmez.",
            "Ortaya çıkabilecek tek üçüncü taraf çerezler Google'a aittir ve yalnızca haritayı yüklemeyi bizzat tercih etmenizden sonra ortaya çıkar. Bu tıklama, haritayı o sefere mahsus yükleme yönündeki kendi kararınızdır.",
          ],
        },
        {
          heading: "6. Çerezleri ve yerel depolamayı silme veya engelleme",
          body: [
            "Çerezleri dilediğiniz zaman tarayıcı ayarlarınızdan, genellikle “Gizlilik”, “Site verileri” veya “Çerezler ve site verileri” bölümünden silebilir veya engelleyebilir, yerel depolama alanını temizleyebilirsiniz. Çoğu tarayıcıda yalnızca www.elifrayman.com'a ait verileri temizlemeniz mümkündür. Site verilerinin silinmesi hem lang çerezini hem de tema ayarını kaldırır.",
            "Bu öğeleri engellemeniz veya silmeniz hâlinde site çalışmaya devam eder; yalnızca dil veya tema tercihiniz hatırlanmaz ve ana adres tarayıcı ayarlarınızın önerdiği dilde açılır.",
          ],
        },
        {
          heading: "7. Değişiklikler ve iletişim",
          body: [
            "Bu politika, sitede kullanılan çerezler veya depolama öğeleri değiştiğinde güncellenebilir. Güncel metin her zaman bu sayfada yayımlanır ve son güncelleme tarihi sayfanın başında yer alır.",
            "Kişisel verilerin nasıl işlendiğine ilişkin ayrıntılı bilgi için Kişisel Verilerin Korunması ve Gizlilik Aydınlatma Metni'ni inceleyebilirsiniz. Her türlü sorunuz için elifrayman@gmail.com adresine yazabilirsiniz.",
          ],
        },
      ],
    },
  },
};

/** Legal documents in any language (Turkish text prevails; translations are informative). */
export const legalFor = (locale: Locale) => inLocale(legal, locale);
