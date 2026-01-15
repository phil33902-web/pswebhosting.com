// Language translation functionality
const translations = {
    de: {
        heroTitle: "Professionelle Webentwicklung zum fairen Preis",
        heroSubtitle: "Ihre digitale Präsenz - entwickelt, aktualisiert und gehostet mit Leidenschaft und Expertise",
        contactBtn: "Kontakt aufnehmen",
        servicesBtn: "Meine Leistungen",
        servicesTitle: "Meine Leistungen",
        service1Title: "Webentwicklung",
        service1Desc: "Individuelle Websites, die genau auf Ihre Bedürfnisse zugeschnitten sind. Moderne Technologien für optimale Performance.",
        service2Title: "Updates & Wartung",
        service2Desc: "Regelmäßige Pflege Ihrer Website, Sicherheitsupdates und Content-Anpassungen für stets aktuelle Inhalte.",
        service3Title: "Hosting",
        service3Desc: "Zuverlässiges Webhosting mit schnellen Ladezeiten, hoher Verfügbarkeit und erstklassigem Support.",
        pricingTitle: "Faire Preise",
        pricingSubtitle: "Ab 40€ pro Projekt",
        pricingDesc: "Transparente Preise ohne versteckte Kosten. Jedes Projekt wird individuell bewertet und fair bepreist.",
        pricingFeature1: "Standard Website",
        pricingPrice1: "ab 40€",
        pricingFeature2: "Monatliche Wartung",
        pricingPrice2: "individuell",
        pricingFeature3: "Hosting Pakete",
        pricingPrice3: "ab 5€/Monat",
        aboutTitle: "Über mich",
        aboutDesc1: "Ich bin Philip, freiberuflicher Webentwickler mit Fokus auf kleine Unternehmen. Mein Ziel ist es, hochwertige digitale Lösungen zu fairen Preisen anzubieten.",
        aboutDesc2: "Mit jahrelanger Erfahrung helfe ich Ihnen, Ihre digitale Präsenz aufzubauen oder zu verbessern - persönlich, zuverlässig und transparent.",
        contactTitle: "Kontaktieren Sie mich",
        contactSubtitle: "Erreichbarkeit",
        contactDesc: "Ich antworte innerhalb von maximal 6 Stunden - rund um die Uhr, 7 Tage die Woche.",
        emailTitle: "Email",
        phoneTitle: "Telefon",
        formName: "Ihr Name",
        formEmail: "Ihre Email",
        formMessage: "Ihre Nachricht",
        formSubmit: "Nachricht senden"
    },
    en: {
        heroTitle: "Professional Web Development at Fair Prices",
        heroSubtitle: "Your digital presence - developed, updated and hosted with passion and expertise",
        contactBtn: "Get in touch",
        servicesBtn: "My services",
        servicesTitle: "My Services",
        service1Title: "Web Development",
        service1Desc: "Custom websites tailored exactly to your needs. Modern technologies for optimal performance.",
        service2Title: "Updates & Maintenance",
        service2Desc: "Regular care for your website, security updates and content adjustments for always up-to-date content.",
        service3Title: "Hosting",
        service3Desc: "Reliable web hosting with fast loading times, high availability and first-class support.",
        pricingTitle: "Fair Pricing",
        pricingSubtitle: "From €40 per project",
        pricingDesc: "Transparent prices with no hidden costs. Each project is individually evaluated and fairly priced.",
        pricingFeature1: "Standard Website",
        pricingPrice1: "from €40",
        pricingFeature2: "Monthly Maintenance",
        pricingPrice2: "custom",
        pricingFeature3: "Hosting Packages",
        pricingPrice3: "from €5/month",
        aboutTitle: "About Me",
        aboutDesc1: "I'm Philip, a freelance web developer focused on small businesses. My goal is to offer high-quality digital solutions at fair prices.",
        aboutDesc2: "With years of experience, I help you build or improve your digital presence - personally, reliably and transparently.",
        contactTitle: "Contact Me",
        contactSubtitle: "Availability",
        contactDesc: "I respond within a maximum of 6 hours - around the clock, 7 days a week.",
        emailTitle: "Email",
        phoneTitle: "Phone",
        formName: "Your Name",
        formEmail: "Your Email",
        formMessage: "Your Message",
        formSubmit: "Send Message"
    },
    tr: {
        heroTitle: "Uygun Fiyata Profesyonel Web Geliştirme",
        heroSubtitle: "Dijital varlığınız - tutku ve uzmanlıkla geliştirilir, güncellenir ve barındırılır",
        contactBtn: "İletişime Geç",
        servicesBtn: "Hizmetlerim",
        servicesTitle: "Hizmetlerim",
        service1Title: "Web Geliştirme",
        service1Desc: "İhtiyaçlarınıza tam olarak uygun özel web siteleri. Optimum performans için modern teknolojiler.",
        service2Title: "Güncellemeler & Bakım",
        service2Desc: "Web sitenizin düzenli bakımı, güvenlik güncellemeleri ve güncel içerik için ayarlamalar.",
        service3Title: "Barındırma",
        service3Desc: "Hızlı yükleme süreleri, yüksek erişilebilirlik ve birinci sınıf destek ile güvenilir web barındırma.",
        pricingTitle: "Adil Fiyatlandırma",
        pricingSubtitle: "Proje başına 40€'dan başlayan fiyatlar",
        pricingDesc: "Gizli maliyet olmadan şeffaf fiyatlar. Her proje bireysel olarak değerlendirilir ve adil fiyatlandırılır.",
        pricingFeature1: "Standart Web Sitesi",
        pricingPrice1: "40€'dan başlayan",
        pricingFeature2: "Aylık Bakım",
        pricingPrice2: "özel",
        pricingFeature3: "Barındırma Paketleri",
        pricingPrice3: "5€/ay'dan başlayan",
        aboutTitle: "Hakkımda",
        aboutDesc1: "Ben Philip, küçük işletmelere odaklanan serbest çalışan bir web geliştiriciyim. Amacım, uygun fiyatlara yüksek kaliteli dijital çözümler sunmaktır.",
        aboutDesc2: "Yılların deneyimiyle, dijital varlığınızı oluşturmanıza veya iyileştirmenize yardımcı oluyorum - kişisel, güvenilir ve şeffaf bir şekilde.",
        contactTitle: "Benimle İletişime Geçin",
        contactSubtitle: "Ulaşılabilirlik",
        contactDesc: "En fazla 6 saat içinde yanıt veririm - haftanın 7 günü, 24 saat.",
        emailTitle: "E-posta",
        phoneTitle: "Telefon",
        formName: "Adınız",
        formEmail: "E-postanız",
        formMessage: "Mesajınız",
        formSubmit: "Mesaj Gönder"
    }
};

let currentLanguage = 'de';

function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = translations[lang][key] || key;
    });
}

// Initialize with default language
document.addEventListener('DOMContentLoaded', () => {
    changeLanguage(currentLanguage);
    feather.replace();
});

// Simple form handling
document.querySelector('form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert(currentLanguage === 'de' ? 'Nachricht wurde gesendet!' : 
          currentLanguage === 'en' ? 'Message has been sent!' : 
          'Mesaj gönderildi!');
    this.reset();
});