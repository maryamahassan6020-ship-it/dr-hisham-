import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Check,
  Clock,
  Droplets,
  Globe,
  HeartPulse,
  MapPin,
  Plus,
  Scale,
  Stethoscope,
  Wind,
} from 'lucide-react';

type Lang = 'ar' | 'en';

interface ClinicInfo {
  en: string;
  ar: string;
  start: number;
  end: number;
  pen: string;
  par: string;
}

const PHONE: string = '20XXXXXXXXXX';
const PHONE_SHOWN: string = '';
const SLOT_MIN = 30;

const DOCTOR_PORTRAIT = '/dr hisham.png';

const CLINICS: ClinicInfo[] = [
  {
    en: 'Top Clinics',
    ar: 'عيادات توب',
    start: 15,
    end: 17,
    pen: 'El Nozha St. at Nasr Road, El Sa’a Square, Rabaa Investment Buildings, Building 13, above Koshary El Tahrir',
    par: 'شارع النزهة مع طريق النصر، ميدان الساعة، عمارات رابعة الاستثماري، عمارة رقم 13، فوق كشري التحرير',
  },
  {
    en: 'Saqr Quraish Clinics',
    ar: 'عيادات صقر قريش',
    start: 19,
    end: 23,
    pen: 'Nasr City, next to the mosque',
    par: 'مدينة نصر، بجوار المسجد',
  },
];

const COPY = {
  en: {
    brand: 'Dr. Hisham Awad',
    n1: 'Home',
    n2: 'The doctor',
    n3: 'Services',
    n4: 'Book & contact',
    book: 'Book a visit',
    welcome: 'Welcome to the clinics of Dr. Hisham Awad',
    h1: 'Where science meets care',
    lead: 'Consultant of internal medicine. Accurate diagnosis and a complete treatment plan, so you feel comfortable and confident from the moment you arrive.',
    careH: 'How we care for our patients',
    careP1:
      'We start by listening, and we give each patient enough time to explain their condition. Then we do a careful clinical examination and review earlier tests to reach the most accurate diagnosis.',
    careP2:
      'We follow the latest medical guidance and check how well each patient responds to treatment, so the care is based on trust and attention.',
    docH: 'Meet the doctor',
    role: 'Consultant of internal medicine',
    cred: [
      'MSc, Faculty of Medicine, Qasr Al-Ainy',
      'Diploma, University of Aberdeen, Scotland',
      'Saudi specialization: Internal Medicine',
      'Consultant, Saba Medical Group (KSA)',
    ],
    whyH: 'Why choose Dr. Hisham',
    why: [
      [
        'Experience that supports accurate diagnosis',
        'A consultant with training in Egypt, Scotland and Saudi Arabia, covering digestive, heart, chest, diabetes and weight problems.',
      ],
      [
        'Care for each patient',
        'Every case gets individual attention, from the first diagnosis until treatment is complete.',
      ],
      [
        'Two easy-to-reach clinics',
        'Clinics in Nasr City with afternoon and evening sessions, so you can pick a time that suits you.',
      ],
    ],
    svcH: 'Medical services',
    svcS: 'Dr. Hisham treats these conditions.',
    svc: [
      'Digestive system and liver diseases',
      'Heart and blood vessel diseases',
      'Chest allergy',
      'Diabetes',
      'Endocrine (glands) problems',
      'Obesity and underweight',
    ],
    bookT: 'Book an appointment',
    bookS: 'Choose the clinic, day and time. Your request opens in WhatsApp or SMS.',
    lName: 'Your name',
    lPhone: 'Phone number',
    lClinic: 'Clinic',
    lDate: 'Date',
    lTime: 'Time',
    lReason: 'Reason for visit (optional)',
    sendWa: 'Send by WhatsApp',
    sendSms: 'Send by SMS',
    note: 'The clinic will confirm your time by message.',
    eFill: 'Please enter your name, phone number, and date.',
    ePhone: 'Please enter a valid phone number.',
    eSetup: 'Booking is not connected yet. Please add the clinic phone number.',
    ok: 'Your request is ready. Press send in the app to finish.',
    foot: 'Dr. Hisham Awad · Consultant of internal medicine',
    map: 'Directions',
    hours: 'Hours: ',
    m: ['Booking request for Dr. Hisham Awad', 'Name', 'Phone', 'Clinic', 'Date', 'Time', 'Reason'],
    am: 'AM',
    pm: 'PM',
    langBtn: 'العربية',
  },
  ar: {
    brand: 'د. هشام عوض',
    n1: 'الصفحة الرئيسية',
    n2: 'عن الطبيب',
    n3: 'خدماتنا الطبية',
    n4: 'الحجز والتواصل',
    book: 'حجز موعد',
    welcome: 'أهلاً بك في عيادات د. هشام عوض',
    h1: 'حيث يلتقي العلم بالرعاية',
    lead: 'استشاري الأمراض الباطنة. تشخيص دقيق وخطة علاج متكاملة، لتشعر بالراحة والثقة من لحظة دخولك العيادة.',
    careH: 'كيف نعتني بمرضانا',
    careP1:
      'نبدأ بالاستماع الجيد للمريض ومنحه الوقت الكافي لشرح حالته، ثم الفحص السريري الدقيق ومراجعة الفحوصات السابقة للوصول إلى أدق تشخيص.',
    careP2:
      'نتبع أحدث التوصيات الطبية ونتابع مدى استجابة كل مريض للعلاج، لتقوم الرعاية على الثقة والاهتمام.',
    docH: 'تعرف على الطبيب',
    role: 'استشاري الأمراض الباطنة',
    cred: [
      'ماجستير، كلية الطب قصر العيني',
      'دبلوم جامعة أبردين، اسكتلندا',
      'تصنيف التخصصات السعودية: الباطنة',
      'استشاري، مجموعة سابا الطبية (السعودية)',
    ],
    whyH: 'لماذا د. هشام عوض',
    why: [
      [
        'خبرة تضمن دقة التشخيص',
        'استشاري تدرب في مصر واسكتلندا والسعودية، ويعالج أمراض الجهاز الهضمي والقلب والصدر والسكر والوزن.',
      ],
      [
        'رعاية مخصصة لكل مريض',
        'كل حالة تحصل على اهتمام خاص، من التشخيص الأول حتى اكتمال العلاج.',
      ],
      [
        'عيادتان سهلتا الوصول',
        'عيادات في مدينة نصر بمواعيد بعد العصر وفي المساء، لتختار الوقت المناسب لك.',
      ],
    ],
    svcH: 'خدماتنا الطبية',
    svcS: 'يعالج د. هشام هذه الحالات.',
    svc: [
      'أمراض الجهاز الهضمي والكبد',
      'أمراض القلب والأوعية الدموية',
      'حساسية الصدر',
      'مرض السكر',
      'مشاكل الغدد الصماء',
      'السمنة والنحافة',
    ],
    bookT: 'احجز موعدك',
    bookS: 'اختر العيادة واليوم والوقت. سيفتح طلبك في واتساب أو رسالة SMS.',
    lName: 'الاسم',
    lPhone: 'رقم الهاتف',
    lClinic: 'العيادة',
    lDate: 'التاريخ',
    lTime: 'الوقت',
    lReason: 'سبب الزيارة (اختياري)',
    sendWa: 'إرسال عبر واتساب',
    sendSms: 'إرسال برسالة SMS',
    note: 'ستؤكد العيادة الموعد برسالة.',
    eFill: 'من فضلك اكتب الاسم ورقم الهاتف والتاريخ.',
    ePhone: 'من فضلك اكتب رقم هاتف صحيحا.',
    eSetup: 'الحجز غير مفعل بعد. يجب إضافة رقم هاتف العيادة.',
    ok: 'طلبك جاهز. اضغط إرسال في التطبيق لإنهاء الحجز.',
    foot: 'د. هشام عوض · استشاري الأمراض الباطنة',
    map: 'الاتجاهات',
    hours: 'المواعيد: ',
    m: ['طلب حجز عند د. هشام عوض', 'الاسم', 'الهاتف', 'العيادة', 'التاريخ', 'الوقت', 'السبب'],
    am: 'ص',
    pm: 'م',
    langBtn: 'English',
  },
} as const;

const SERVICE_ICONS = [Stethoscope, HeartPulse, Wind, Droplets, Activity, Scale];

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function formatTimeLabel(h: number, m: number, lang: Lang) {
  const H = h % 24;
  let x = H % 12;
  if (x === 0) x = 12;
  return `${x}:${pad(m)} ${H >= 12 ? COPY[lang].pm : COPY[lang].am}`;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('lang');
      return saved === 'en' || saved === 'ar' ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  const todayStr = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }, []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [clinicIdx, setClinicIdx] = useState(0);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [reason, setReason] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'error' | 'ok' | 'idle' }>({
    text: '',
    type: 'idle',
  });
  const [imgError, setImgError] = useState(false);

  const t = COPY[lang];

  const timeOptions = useMemo(() => {
    const c = CLINICS[clinicIdx];
    const slots: string[] = [];
    for (let m = c.start * 60; m < c.end * 60; m += SLOT_MIN) {
      slots.push(formatTimeLabel(Math.floor(m / 60), m % 60, lang));
    }
    return slots;
  }, [clinicIdx, lang]);

  useEffect(() => {
    if (timeOptions.length > 0 && !timeOptions.includes(timeSlot)) {
      setTimeSlot(timeOptions[0]);
    }
  }, [timeOptions, timeSlot]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.removeAttribute('data-theme');
    document.title = t.brand;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // ignore storage failures
    }
  }, [lang, t.brand]);

  const handleClinicChange = (idx: number) => {
    setClinicIdx(idx);
    const c = CLINICS[idx];
    setTimeSlot(formatTimeLabel(c.start, 0, lang));
  };

  const handleBook = (channel: 'wa' | 'sms') => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedReason = reason.trim();

    if (!trimmedName || !trimmedPhone || !date) {
      setStatusMsg({ text: t.eFill, type: 'error' });
      return;
    }
    if (!/^\+?[0-9\s-]{8,}$/.test(trimmedPhone)) {
      setStatusMsg({ text: t.ePhone, type: 'error' });
      return;
    }
    if (/X/.test(PHONE)) {
      setStatusMsg({ text: t.eSetup, type: 'error' });
      return;
    }

    const c = CLINICS[clinicIdx];
    const m = t.m;
    const body = `${m[0]}\n${m[1]}: ${trimmedName}\n${m[2]}: ${trimmedPhone}\n${m[3]}: ${c[lang]}\n${m[4]}: ${date}\n${m[5]}: ${timeSlot}${
      trimmedReason ? `\n${m[6]}: ${trimmedReason}` : ''
    }`;

    const url =
      channel === 'wa'
        ? `https://wa.me/${PHONE}?text=${encodeURIComponent(body)}`
        : `sms:+${PHONE}?&body=${encodeURIComponent(body)}`;

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();

    setStatusMsg({ text: t.ok, type: 'ok' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Utility Bar */}
      <div className="topbar">
        <div className="wrap">
          <div className="topbar-info">
            {CLINICS.map((c, idx) => (
              <React.Fragment key={c.en}>
                {idx > 0 && (
                  <span className="topbar-sep" aria-hidden="true">
                    |
                  </span>
                )}
                <span className="topbar-item">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {c[lang]} ({formatTimeLabel(c.start, 0, lang)} – {formatTimeLabel(c.end, 0, lang)})
                  </span>
                </span>
              </React.Fragment>
            ))}
            {PHONE_SHOWN ? (
              <>
                <span className="topbar-sep" aria-hidden="true">
                  |
                </span>
                <a className="topbar-item" dir="ltr" href={`tel:${PHONE_SHOWN.replace(/\s/g, '')}`}>
                  {PHONE_SHOWN}
                </a>
              </>
            ) : null}
          </div>

          <button
            type="button"
            className="lang-btn"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            aria-label="Language"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.langBtn}</span>
          </button>
        </div>
      </div>

      {/* 3-Zone Sticky Header */}
      <header className="hd">
        <div className="wrap">
          <a className="brand" href="#home">
            {t.brand}
          </a>
          <nav aria-label="Primary">
            <a href="#home">{t.n1}</a>
            <a href="#doctor">{t.n2}</a>
            <a href="#services">{t.n3}</a>
            <a href="#contact">{t.n4}</a>
          </nav>
          <a className="btn" href="#contact">
            {t.book}
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Modern Medical Hero */}
        <div className="hero" id="home">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <small className="hero-kicker">{t.welcome}</small>
                <h1>{t.h1}</h1>
                <p className="lead">{t.lead}</p>
                <div className="hero-actions">
                  <a className="btn" href="#contact">
                    {t.book}
                  </a>
                  <a className="btn alt" href="#doctor">
                    {t.docH}
                  </a>
                </div>
                <div className="hero-meta">
                  {CLINICS.map((c) => (
                    <div className="hero-meta-item" key={c.en}>
                      <strong>{c[lang]}</strong>
                      <span>
                        {t.hours}
                        {formatTimeLabel(c.start, 0, lang)} – {formatTimeLabel(c.end, 0, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-portrait-frame">
                {!imgError ? (
                  <img
                    className="ph"
                    src={DOCTOR_PORTRAIT}
                    alt="Dr. Hisham Awad"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div
                    className="ph flex flex-col items-center justify-center p-6 text-center"
                    style={{ backgroundColor: 'var(--mist)', color: 'var(--blue)' }}
                  >
                    <Plus className="w-10 h-10 mb-2" aria-hidden="true" />
                    <span className="font-bold">{t.brand}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* How We Care */}
        <section>
          <div className="wrap care-grid">
            <div>
              <h2>{t.careH}</h2>
            </div>
            <div className="care-prose">
              <p>{t.careP1}</p>
              <p>{t.careP2}</p>
            </div>
          </div>
        </section>

        {/* Meet the Doctor */}
        <section className="alt-bg" id="doctor">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.docH}</h2>
            </div>
            <div className="doc">
              {!imgError ? (
                <img
                  src={DOCTOR_PORTRAIT}
                  alt="Dr. Hisham Awad"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div
                  className="w-full aspect-[3/4] rounded-2xl flex items-center justify-center border"
                  style={{ backgroundColor: 'var(--mist)', borderColor: 'var(--line)', color: 'var(--blue)' }}
                >
                  <Plus className="w-10 h-10" aria-hidden="true" />
                </div>
              )}
              <div>
                <h3>{t.brand}</h3>
                <p className="r">{t.role}</p>
                <ul>
                  {t.cred.map((item) => (
                    <li key={item}>
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a className="btn" href="#contact">
                  {t.book}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section>
          <div className="wrap">
            <div className="section-head">
              <h2>{t.whyH}</h2>
            </div>
            <div className="three">
              {t.why.map(([title, desc], idx) => (
                <div className="card" key={title}>
                  <span className="card-num">0{idx + 1}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Medical Services */}
        <section className="alt-bg" id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.svcH}</h2>
              <p className="sub">{t.svcS}</p>
            </div>
            <div className="svc">
              {t.svc.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx] || Stethoscope;
                return (
                  <div className="card" key={service}>
                    <div className="ic" aria-hidden="true">
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                    <h3>{service}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Booking & Clinic Locations */}
        <section id="contact">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.bookT}</h2>
              <p className="sub">{t.bookS}</p>
            </div>

            <div className="booking-layout">
              <div className="clinic-cards">
                {CLINICS.map((c) => {
                  const address = lang === 'ar' ? c.par : c.pen;
                  return (
                    <div className="clinic-card" key={c.en}>
                      <h3>{c[lang]}</h3>
                      <p>{address}</p>
                      <p className="clinic-hours">
                        {t.hours}
                        {formatTimeLabel(c.start, 0, lang)} – {formatTimeLabel(c.end, 0, lang)}
                      </p>
                      <a
                        className="clinic-map-link"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.par)}`}
                        target="_blank"
                        rel="noopener"
                      >
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        <span>{t.map}</span>
                      </a>
                    </div>
                  );
                })}
              </div>

              <div className="form-card">
                <form onSubmit={(e) => e.preventDefault()} noValidate>
                  <div>
                    <label htmlFor="n">{t.lName}</label>
                    <input
                      id="n"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="p">{t.lPhone}</label>
                    <input
                      id="p"
                      type="tel"
                      autoComplete="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="c">{t.lClinic}</label>
                    <select
                      id="c"
                      value={clinicIdx}
                      onChange={(e) => handleClinicChange(Number(e.target.value))}
                    >
                      {CLINICS.map((c, idx) => (
                        <option key={c.en} value={idx}>
                          {c[lang]} ({formatTimeLabel(c.start, 0, lang)} – {formatTimeLabel(c.end, 0, lang)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="d">{t.lDate}</label>
                    <input
                      id="d"
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <div className="full">
                    <label htmlFor="t">{t.lTime}</label>
                    <select
                      id="t"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                    >
                      {timeOptions.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="full">
                    <label htmlFor="r">{t.lReason}</label>
                    <textarea
                      id="r"
                      rows={3}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </div>
                  <div className="full">
                    <div className="btns">
                      <button className="btn wa" type="button" onClick={() => handleBook('wa')}>
                        {t.sendWa}
                      </button>
                      <button className="btn" type="button" onClick={() => handleBook('sms')}>
                        {t.sendSms}
                      </button>
                    </div>
                    <p
                      id="msg"
                      role="status"
                      style={{
                        color: statusMsg.type === 'ok' ? 'var(--blue)' : 'var(--red)',
                      }}
                    >
                      {statusMsg.text}
                    </p>
                    <p className="note">{t.note}</p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wrap">
          <div className="cols">
            {CLINICS.map((c) => {
              const address = lang === 'ar' ? c.par : c.pen;
              return (
                <div key={c.en}>
                  <h3>{c[lang]}</h3>
                  <p>{address}</p>
                  <p>
                    {t.hours}
                    {formatTimeLabel(c.start, 0, lang)} – {formatTimeLabel(c.end, 0, lang)}
                  </p>
                  <div className="links">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.par)}`}
                      target="_blank"
                      rel="noopener"
                    >
                      {t.map}
                    </a>
                    {PHONE_SHOWN ? (
                      <a dir="ltr" href={`tel:${PHONE_SHOWN.replace(/\s/g, '')}`}>
                        {PHONE_SHOWN}
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="cp">{t.foot}</div>
        </div>
      </footer>
    </div>
  );
}
