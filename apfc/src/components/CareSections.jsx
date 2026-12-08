import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'
import studio from '../assets/about-studio.webp'
import consultation from '../assets/consultation.webp'
import physio from '../assets/services-care.webp'
import rehab from '../assets/rehab.webp'
import fitness from '../assets/fitness.webp'
import './CareSections.css'

const choose = (lang, pair) => pair[lang === 'bn' ? 1 : 0]
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Joydebpur%2C%20Gazipur%2C%20Bangladesh'
const demo = ['Prototype content · confirm details before publishing.', 'নমুনা তথ্য · প্রকাশের আগে যাচাই করুন।']

export function TopInfo({lang, setLang}) {
  const t = pair => choose(lang, pair)
  return <div className="info-bar" aria-label={t(['Clinic information','ক্লিনিকের তথ্য'])}>
    <div className="info-inner">
      <div className="info-details">
        <a href="#contact"><Mark name="phone" /> <span>+880 1XXX-XXXXXX <small>({t(['sample','নমুনা'])})</small></span></a>
        <span className="info-hours"><Mark name="clock" /> {t(['Sat–Thu · 9 AM–8 PM (sample)','শনি–বৃহঃ · সকাল ৯টা–রাত ৮টা (নমুনা)'])}</span>
        <a href={mapUrl} target="_blank" rel="noopener noreferrer"><Mark name="pin" /> {t(['Joydebpur, Gazipur','জয়দেবপুর, গাজীপুর'])}</a>
      </div>
      <div className="info-language" role="group" aria-label={t(['Language','ভাষা'])}><button type="button" aria-pressed={lang==='en'} onClick={()=>setLang('en')} lang="en">EN</button><button type="button" aria-pressed={lang==='bn'} onClick={()=>setLang('bn')} lang="bn">বাংলা</button></div>
    </div>
  </div>
}

function Mark({name}) {
  const paths = {
    phone:'M5 3h4l2 5-3 2c1.4 3 3 4.6 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z',
    clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2',
    pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    pulse:'M2 12h5l3-7 4 14 3-7h5',
    wave:'M2 10c4-9 6 9 10 0s6 9 10 0M2 16c4-9 6 9 10 0s6 9 10 0',
    shield:'M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6l-9-4ZM8 12l3 3 5-6',
    move:'M12 3v18M3 12h18M9 6l3-3 3 3M6 9l-3 3 3 3M9 18l3 3 3-3M18 9l3 3-3 3',
    heart:'M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-5 5 3 12 8 16 5-4 13-11 8-16Z',
    check:'m5 12 4 4L19 6',
    book:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3V4Zm9 2v15',
    user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-3c0-4 16-4 16 0v3',
    dumbbell:'M3 8v8M6 6v12m12-12v12m3-10v8M6 12h12',
    spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z',
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.check}/></svg>
}

function Section({id, label, heading, accent, intro, lang, children, extraClass=''}) {
  const ref = useRef(null)
  const t = pair => choose(lang, pair)
  useEffect(() => {
    const node=ref.current
    if (!node || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry=>entry.isIntersecting)) {
        node.classList.add('care-enter')
        observer.disconnect()
      }
    }, { threshold: 0.05, rootMargin:'0px 0px -24px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <section id={id} ref={ref} className={'care-section '+extraClass} aria-labelledby={id+'-title'}>
    <div className="care-shell">
      <div className="care-heading"><div><p className="care-kicker">{t(label)}</p><h2 id={id+'-title'}>{t(heading)} <em>{t(accent)}</em></h2></div><p>{t(intro)}</p></div>
      {children}
    </div>
  </section>
}

function Book({lang, service='Consultation', children}) {
  return <button type="button" className="care-button" onClick={()=>window.dispatchEvent(new CustomEvent('apfc:appointment',{detail:{service}}))}>{children || choose(lang,['Request a visit','অ্যাপয়েন্টমেন্ট নিন'])}<Arrow /></button>
}

const equipment = [
  {name:['Therapeutic ultrasound','থেরাপিউটিক আল্ট্রাসাউন্ড'], tag:['Equipment example 01','যন্ত্রের নমুনা ০১'], description:['A clinician may use therapeutic ultrasound as an adjunct after assessment. Suitability depends on the individual and clinical indication.','মূল্যায়নের পর প্রয়োজন অনুযায়ী বিশেষজ্ঞ আল্ট্রাসাউন্ড ব্যবহার করতে পারেন।'], kind:'wave', detail:['Assessment-led use','মূল্যায়নভিত্তিক ব্যবহার']},
  {name:['Electrical stimulation','ইলেকট্রিক্যাল স্টিমুলেশন'],tag:['Equipment example 02','যন্ত্রের নমুনা ০২'],description:['An example of equipment that may be considered for selected rehabilitation goals. Ask a clinician about indications and precautions.','নির্দিষ্ট পুনর্বাসন লক্ষ্যে ব্যবহারযোগ্য একটি উদাহরণ। সতর্কতা সম্পর্কে বিশেষজ্ঞের পরামর্শ নিন।'],kind:'pulse',detail:['Clinician supervised','বিশেষজ্ঞের তত্ত্বাবধানে']},
  {name:['Exercise equipment','ব্যায়ামের সরঞ্জাম'],tag:['Equipment example 03','যন্ত্রের নমুনা ০৩'],description:['Resistance bands, weights and balance aids can support graded movement practice when appropriate.','প্রয়োজন অনুযায়ী ব্যান্ড, ওজন ও ভারসাম্যের সরঞ্জাম ব্যবহার করা যেতে পারে।'],kind:'dumbbell',detail:['Individualized progression','ব্যক্তিকেন্দ্রিক অগ্রগতি']},
  {name:['Mobility assessment','চলনক্ষমতা মূল্যায়ন'],tag:['Equipment example 04','যন্ত্রের নমুনা ০৪'],description:['Simple movement measures can help a clinician track function and discuss recovery goals.','চলনক্ষমতার পরিমাপের মাধ্যমে কার্যক্ষমতা ও পুনরুদ্ধারের লক্ষ্য আলোচনা করা যায়।'],kind:'move',detail:['Track movement','চলাচলের অগ্রগতি পর্যবেক্ষণ']},
]

function EquipmentArt({kind}) {
  return <svg className="equipment-art" aria-hidden="true" viewBox="0 0 360 240" fill="none">
    <defs><linearGradient id={'device-'+kind} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#cad9c5"/></linearGradient></defs>
    <ellipse cx="180" cy="213" rx="118" ry="12" fill="#143d33" opacity=".09"/>
    {kind==='dumbbell' ? <g stroke="#183e35" strokeWidth="4" strokeLinejoin="round"><path d="M83 120h194v25H83z" fill="#c8d9ba"/><rect x="58" y="91" width="36" height="82" rx="10" fill="#52795b"/><rect x="100" y="75" width="38" height="114" rx="10" fill="#d5e8ad"/><rect x="222" y="75" width="38" height="114" rx="10" fill="#d5e8ad"/><rect x="266" y="91" width="36" height="82" rx="10" fill="#52795b"/></g> : kind==='move' ? <g stroke="#365e47" strokeWidth="4" strokeLinecap="round"><circle cx="180" cy="40" r="24" fill="#d5e8ad"/><path d="M180 65v68m0-52-64 39m64-39 64 39m-64 13-42 65m42-65 42 65"/><circle cx="180" cy="132" r="6" fill="#365e47"/><path d="M102 108a80 80 0 0 1 156 0" strokeDasharray="6 8"/><path d="m247 97 11 11 8-13"/></g> : <g stroke="#365e47" strokeWidth="2.5"><rect x="78" y="35" width="204" height="157" rx="24" fill={'url(#device-'+kind+')'}/><rect x="99" y="56" width="162" height="79" rx="12" fill="#183e35"/><path d={kind==='pulse'?'M110 97h23l10-22 14 43 15-30 12 9h65':'M111 96q17-36 34 0t34 0 34 0 34 0'} stroke="#d5e8ad" strokeWidth="3" strokeLinecap="round"/><circle cx="180" cy="163" r="13" fill="#d5e8ad"/><circle cx="130" cy="163" r="6" fill="#638361"/><circle cx="230" cy="163" r="6" fill="#638361"/><path d="M282 156c47 0 43 54 2 54h-20" strokeWidth="3"/><rect x="240" y="201" width="30" height="17" rx="7" fill="#c8d9ba"/></g>}
  </svg>
}

function Technology({lang}) {
  const [active,setActive] = useState(0)
  const t=pair=>choose(lang,pair)
  const item=equipment[active]
  return <Section id="technology" lang={lang} label={['11 / Treatment technology','১১ / চিকিৎসা প্রযুক্তি']} heading={['Tools for','সরঞ্জাম ও']} accent={['better movement.','চলনক্ষমতা।']} intro={['Explore example equipment and how it might support assessment and rehabilitation.','মূল্যায়ন ও পুনর্বাসনে সহায়ক যন্ত্রের নমুনা দেখুন।']}>
    <div className="technology-grid"><div className="technology-list" aria-label={t(['Equipment options','সরঞ্জামের বিকল্প'])}>
      {equipment.map((entry,index)=><button key={entry.kind} type="button" className={'technology-tab '+(active===index?'is-selected':'')} aria-pressed={active===index} onClick={()=>setActive(index)}><span className="care-icon"><Mark name={entry.kind}/></span><span><small>{t(entry.tag)}</small><strong>{t(entry.name)}</strong></span><Arrow diagonal={false}/></button>)}
    </div><article className="technology-panel" key={item.kind} aria-live="polite"><div className="equipment-visual"><span className="care-pill">{t(['Concept illustration','ধারণামূলক চিত্র'])}</span><EquipmentArt kind={item.kind}/></div><div className="technology-copy"><div><p className="care-kicker">{t(item.detail)}</p><h3>{t(item.name)}</h3><p>{t(item.description)}</p></div><Book lang={lang} service="Physiotherapy"/></div></article></div>
    <p className="care-note">{t(['Illustrated equipment examples only; APFC inventory and indications are not verified.','সরঞ্জামের নমুনা চিত্র; ক্লিনিকের প্রকৃত তালিকা যাচাই করা হয়নি।'])}</p>
  </Section>
}

const approaches=[
  [['Manual therapy','ম্যানুয়াল থেরাপি'],['Hands-on techniques may be considered alongside movement and education when suitable.','প্রয়োজন অনুযায়ী হাতে প্রয়োগ করা কৌশল, চলাচল ও শিক্ষা একসঙ্গে বিবেচনা করা হয়।'],'move'],
  [['Therapeutic exercise','থেরাপিউটিক ব্যায়াম'],['A tailored plan can address strength, flexibility, balance and functional goals.','ব্যক্তিগত পরিকল্পনায় শক্তি, নমনীয়তা, ভারসাম্য ও কার্যক্ষমতার লক্ষ্য রাখা হয়।'],'dumbbell'],
  [['Movement retraining','চলাচলের পুনঃপ্রশিক্ষণ'],['Practice meaningful activities with feedback, pacing and progression.','প্রতিক্রিয়া ও ধাপে ধাপে অগ্রগতির মাধ্যমে প্রয়োজনীয় কাজ অনুশীলন।'],'pulse'],
  [['Education & self-management','শিক্ষা ও স্ব-ব্যবস্থাপনা'],['Learn about pacing, activity habits and questions to discuss with your clinician.','কাজের গতি, দৈনন্দিন অভ্যাস ও বিশেষজ্ঞকে করার প্রশ্ন সম্পর্কে জানুন।'],'book'],
]

function Approaches({lang}) {
  const t=pair=>choose(lang,pair)
  return <Section id="approaches" lang={lang} label={['12 / Specialized approaches','১২ / বিশেষায়িত চিকিৎসা পদ্ধতি']} heading={['Care shaped','ব্যক্তিগত চাহিদা']} accent={['around you.','ভিত্তিক সেবা।']} intro={['Different approaches can be combined according to assessment findings and individual needs.','মূল্যায়ন ও ব্যক্তিগত প্রয়োজন অনুযায়ী বিভিন্ন পদ্ধতি মিলিয়ে ব্যবহার করা যায়।']}>
    <div className="approach-layout"><figure className="care-photo"><img src={physio} alt={t(['Illustrative physiotherapy session','ফিজিওথেরাপি সেশনের নমুনা চিত্র'])} loading="lazy"/><figcaption>{t(['Illustrative care image','সেবার নমুনা চিত্র'])}</figcaption></figure><div className="approach-grid">{approaches.map(([name,description,icon],index)=><article className="care-card" key={icon}><div className="card-top"><span className="care-icon"><Mark name={icon}/></span><span className="care-index">0{index+1}</span></div><h3>{t(name)}</h3><p>{t(description)}</p></article>)}</div></div>
    <p className="care-note">{t(demo)}</p>
  </Section>
}

const journey=[
  [['Listen & assess','শোনা ও মূল্যায়ন'],['Discuss your concerns, history, everyday activities and goals.','আপনার সমস্যা, ইতিহাস, দৈনন্দিন কাজ ও লক্ষ্য আলোচনা করুন।']],
  [['Plan together','যৌথ পরিকল্পনা'],['Agree on goals and understand the proposed care options.','লক্ষ্য নির্ধারণ ও সম্ভাব্য সেবার পদ্ধতি বুঝে নিন।']],
  [['Practice & progress','অনুশীলন ও অগ্রগতি'],['Review movement practice and adjust the plan as needed.','অনুশীলন পর্যালোচনা করে প্রয়োজনমতো পরিকল্পনা বদলানো হয়।']],
  [['Review outcomes','ফলাফল পর্যালোচনা'],['Discuss changes in function, comfort and confidence.','কার্যক্ষমতা, স্বাচ্ছন্দ্য ও আত্মবিশ্বাসের পরিবর্তন আলোচনা করুন।']],
  [['Stay supported','পরবর্তী সহায়তা'],['Make a follow-up or self-management plan suited to your needs.','প্রয়োজন অনুযায়ী ফলো-আপ বা স্ব-ব্যবস্থাপনার পরিকল্পনা করুন।']],
]

function Journey({lang}) {
  const t=pair=>choose(lang,pair)
  return <Section id="recovery-journey" lang={lang} extraClass="journey-section" label={['13 / Patient recovery journey','১৩ / রোগীর পুনরুদ্ধার যাত্রা']} heading={['One step','এক ধাপ']} accent={['at a time.','করে এগিয়ে চলা।']} intro={['An example of the patient experience from the first conversation to follow-up.','প্রথম আলোচনা থেকে ফলো-আপ পর্যন্ত একটি নমুনা সেবার অভিজ্ঞতা।']}>
    <ol className="journey-grid">{journey.map(([name,detail],index)=><li key={index}><div className="journey-number">0{index+1}</div><div className="journey-content"><h3>{t(name)}</h3><p>{t(detail)}</p></div></li>)}</ol>
    <div className="journey-bottom"><p>{t(['Every recovery journey is different. Progress and the number of visits depend on your situation.','প্রতিটি পুনরুদ্ধারের যাত্রা আলাদা। অগ্রগতি ও সেশনের সংখ্যা ব্যক্তিভেদে নির্ভর করে।'])}</p><Book lang={lang}/></div>
  </Section>
}

const strengths=[
  [['A plan that fits you','আপনার উপযোগী পরিকল্পনা'],['Discuss practical goals based on your routine and needs.','দৈনন্দিন কাজ ও চাহিদা অনুযায়ী বাস্তবসম্মত লক্ষ্য।'],'user'],
  [['Clear communication','স্পষ্ট যোগাযোগ'],['Understand the options and ask questions along the way.','সেবার পদ্ধতি বুঝুন এবং প্রশ্ন করুন।'],'book'],
  [['Movement-led care','চলাচলভিত্তিক সেবা'],['Explore rehabilitation, fitness and functional movement together.','পুনর্বাসন, ফিটনেস ও কার্যকর চলাচল একসঙ্গে বিবেচনা।'],'move'],
  [['Comfort & dignity','স্বাচ্ছন্দ্য ও মর্যাদা'],['Discuss preferences, boundaries and accessibility needs.','ব্যক্তিগত পছন্দ, সীমারেখা ও প্রবেশগম্যতার চাহিদা জানান।'],'shield'],
]

function WhyChoose({lang}) {
  const t=pair=>choose(lang,pair)
  return <Section id="why-apfc" lang={lang} label={['14 / Why choose APFC','১৪ / কেন এপিএফসি']} heading={['Care that feels','যত্ন যা']} accent={['personal.','আপনার জন্য।']} intro={['Our proposed patient-care principles put everyday movement and informed choices at the center.','প্রস্তাবিত সেবার মূল লক্ষ্য দৈনন্দিন চলাচল ও সচেতন সিদ্ধান্ত।']}>
    <div className="why-grid">{strengths.map(([name,detail,icon])=><article className="care-card why-card" key={icon}><span className="care-icon"><Mark name={icon}/></span><h3>{t(name)}</h3><p>{t(detail)}</p></article>)}</div>
    <p className="care-note">{t(demo)}</p>
  </Section>
}

function PrivacyCare({lang}) {
  const t=pair=>choose(lang,pair)
  const points=[
    [['Female practitioner preference','নারী বিশেষজ্ঞের পছন্দ'],['Request a female practitioner when discussing your visit, subject to availability.','প্রাপ্যতা সাপেক্ষে নারী বিশেষজ্ঞের অনুরোধ করুন।']],
    [['Private consultation space','ব্যক্তিগত পরামর্শের স্থান'],['Ask about separate treatment arrangements and your comfort preferences.','আলাদা চিকিৎসার ব্যবস্থা ও স্বাচ্ছন্দ্যের পছন্দ সম্পর্কে জিজ্ঞাসা করুন।']],
    [['Consent and choice','সম্মতি ও পছন্দ'],['Discuss your boundaries, support person and any examination before proceeding.','পরীক্ষার আগে আপনার সীমারেখা, সহায়ক ব্যক্তি ও সম্মতি নিয়ে আলোচনা করুন।']],
  ]
  return <Section id="womens-privacy" lang={lang} label={['15 / Women’s comfort & privacy','১৫ / নারীদের স্বাচ্ছন্দ্য ও গোপনীয়তা']} heading={['Your comfort','আপনার স্বাচ্ছন্দ্য']} accent={['comes first.','সবার আগে।']} intro={['A considerate care experience starts with a conversation about what makes you feel comfortable.','আপনার স্বাচ্ছন্দ্যের বিষয়ে আলোচনা দিয়েই যত্নশীল সেবার শুরু।']}>
    <div className="privacy-layout"><div className="privacy-copy"><span className="care-pill"><Mark name="shield"/>{t(['Privacy by design','গোপনীয়তার পরিকল্পনা'])}</span>{points.map(([name,detail],index)=><div className="privacy-item" key={index}><span className="care-icon"><Mark name="check"/></span><div><h3>{t(name)}</h3><p>{t(detail)}</p></div></div>)}<Book lang={lang}/><p className="care-note">{t(['Sample arrangements; confirm practitioner availability and facilities directly with the clinic.','নমুনা ব্যবস্থা; বিশেষজ্ঞ ও সুবিধার প্রাপ্যতা ক্লিনিক থেকে নিশ্চিত করুন।'])}</p></div><figure className="care-photo privacy-photo"><img src={consultation} alt={t(['Illustration of a consultation setting','পরামর্শের নমুনা পরিবেশ'])} loading="lazy"/><figcaption>{t(['Illustrative image · Not verified clinic facilities','নমুনা চিত্র · যাচাইকৃত ক্লিনিক নয়'])}</figcaption></figure></div>
  </Section>
}

const gallery=[
  {image:studio, title:['Clinic environment','ক্লিনিকের পরিবেশ'],description:['Illustrative studio interior','স্টুডিওর নমুনা অভ্যন্তর']},
  {image:consultation,title:['Consultation area','পরামর্শের স্থান'],description:['Illustrative assessment space','মূল্যায়নের নমুনা স্থান']},
  {image:physio,title:['Treatment space','চিকিৎসার স্থান'],description:['Illustrative treatment session','চিকিৎসা সেশনের নমুনা']},
  {image:rehab,title:['Rehabilitation area','পুনর্বাসনের স্থান'],description:['Illustrative rehabilitation session','পুনর্বাসন সেশনের নমুনা']},
  {image:fitness,title:['Exercise studio','ব্যায়াম স্টুডিও'],description:['Illustrative exercise session','ব্যায়াম সেশনের নমুনা']},
]

function Gallery({lang}) {
  const [active,setActive]=useState(0)
  const dialogRef=useRef(null)
  const t=pair=>choose(lang,pair)
  const change=direction=>setActive(value=>(value+direction+gallery.length)%gallery.length)
  function open(index){setActive(index);dialogRef.current.showModal()}
  return <Section id="gallery" lang={lang} label={['16 / Clinic facilities & gallery','১৬ / ক্লিনিক সুবিধা ও গ্যালারি']} heading={['A space','একটি পরিবেশ']} accent={['to feel at ease.','স্বাচ্ছন্দ্যের জন্য।']} intro={['Take a visual tour of the proposed care environment. Select any image to explore the gallery.','প্রস্তাবিত সেবার পরিবেশ দেখুন। ছবি নির্বাচন করে গ্যালারি ঘুরে দেখুন।']}>
    <div className="gallery-grid">{gallery.map((item,index)=><button type="button" key={item.title[0]} className={'gallery-card gallery-card-'+index} onClick={()=>open(index)}><img src={item.image} alt="" loading="lazy"/><span><strong>{t(item.title)}</strong><Arrow/></span></button>)}</div>
    <p className="care-note">{t(['Illustrative images only. Replace with consented photographs of the actual APFC premises before launch.','শুধু নমুনা চিত্র। প্রকাশের আগে প্রকৃত ক্লিনিকের অনুমোদিত ছবি ব্যবহার করুন।'])}</p>
    <dialog className="care-lightbox" ref={dialogRef} aria-labelledby="gallery-caption" onKeyDown={event=>{if(event.key==='ArrowLeft')change(-1);if(event.key==='ArrowRight')change(1)}}>
      <div className="lightbox-head"><span>{active+1} / {gallery.length}</span><button type="button" className="care-round" onClick={()=>dialogRef.current.close()} aria-label={t(['Close gallery','গ্যালারি বন্ধ করুন'])}>×</button></div>
      <img src={gallery[active].image} alt={t(gallery[active].description)}/>
      <div className="lightbox-bottom"><button type="button" className="care-round" onClick={()=>change(-1)} aria-label={t(['Previous photo','আগের ছবি'])}>←</button><div id="gallery-caption" aria-live="polite"><strong>{t(gallery[active].title)}</strong><small>{t(gallery[active].description)}</small></div><button type="button" className="care-round" onClick={()=>change(1)} aria-label={t(['Next photo','পরের ছবি'])}>→</button></div>
    </dialog>
  </Section>
}

const stories=[
  {title:['Returning to everyday movement','দৈনন্দিন চলাচলে ফেরা'],goal:['Example: everyday mobility','উদাহরণ: দৈনন্দিন চলাচল'],text:['“The example care plan helped me understand what to discuss with my physiotherapist and how to set practical movement goals.”','“নমুনা পরিকল্পনাটি ফিজিওথেরাপিস্টের সঙ্গে কী আলোচনা করতে হবে এবং লক্ষ্য কীভাবে ঠিক করতে হবে তা বুঝতে সাহায্য করে।”'],initial:'A',name:['Sample patient A','নমুনা রোগী A']},
  {title:['Working toward an active routine','সক্রিয় জীবনের দিকে এগোনো'],goal:['Example: activity goals','উদাহরণ: সক্রিয়তার লক্ষ্য'],text:['“I wanted to explore a manageable way to return to activity. The example journey shows how a plan could be adjusted along the way.”','“সক্রিয় জীবনে ফেরার সহজ উপায় খুঁজতে চেয়েছিলাম। নমুনা যাত্রাটি পরিকল্পনা বদলানোর ধারণা দেখায়।”'],initial:'B',name:['Sample patient B','নমুনা রোগী B']},
  {title:['Building confidence in movement','চলাচলে আত্মবিশ্বাস তৈরি'],goal:['Example: recovery planning','উদাহরণ: পুনরুদ্ধারের পরিকল্পনা'],text:['“Having a clear explanation of the next steps is the kind of support I would look for during recovery.”','“পুনরুদ্ধারের সময় পরবর্তী ধাপের স্পষ্ট ব্যাখ্যা এমন একটি সহায়তা যা আমি চাইব।”'],initial:'C',name:['Sample patient C','নমুনা রোগী C']},
]

function Stories({lang}) {
  const [index,setIndex]=useState(0)
  const t=pair=>choose(lang,pair)
  const story=stories[index]
  const change=direction=>setIndex(value=>(value+direction+stories.length)%stories.length)
  return <Section id="patient-stories" lang={lang} label={['17 / Patient stories & reviews','১৭ / রোগীর গল্প ও মতামত']} heading={['Every journey','প্রতিটি যাত্রার']} accent={['has a story.','একটি গল্প আছে।']} intro={['A preview of the story and feedback layout. No real patient reviews are included yet.','গল্প ও মতামত বিভাগের নমুনা। এখনো প্রকৃত রোগীর মতামত যোগ করা হয়নি।']}>
    <div className="story-layout"><div className="story-side"><span className="story-quote" aria-hidden="true">“</span><p className="care-kicker">{t(['Fictional example','কাল্পনিক উদাহরণ'])}</p><h3>{t(['A voice for every goal.','প্রতিটি লক্ষ্যের একটি কণ্ঠ।'])}</h3><p>{t(['Real experiences will appear here only with patient consent.','রোগীর সম্মতি পাওয়ার পর প্রকৃত অভিজ্ঞতা এখানে থাকবে।'])}</p><div className="story-controls"><button className="care-round" type="button" onClick={()=>change(-1)} aria-label={t(['Previous story','আগের গল্প'])}>←</button><span>{String(index+1).padStart(2,'0')} / 03</span><button className="care-round" type="button" onClick={()=>change(1)} aria-label={t(['Next story','পরের গল্প'])}>→</button></div></div><article className="story-panel" key={story.initial} aria-live="polite"><span className="care-pill">{t(story.goal)}</span><h3>{t(story.title)}</h3><blockquote>{t(story.text)}</blockquote><div className="story-person"><span aria-hidden="true">{story.initial}</span><div><strong>{t(story.name)}</strong><small>{t(['Fictional sample · Not a testimonial','কাল্পনিক নমুনা · প্রকৃত মতামত নয়'])}</small></div></div></article></div>
    <div className="care-dots" aria-label={t(['Select story','গল্প নির্বাচন'])}>{stories.map((item,i)=><button type="button" key={item.initial} aria-label={t(['Story','গল্প'])+' '+(i+1)} aria-pressed={index===i} onClick={()=>setIndex(i)}/>)}</div>
  </Section>
}

const programs=[
  {name:['Strength & mobility','শক্তি ও চলনক্ষমতা'],detail:['An example of guided movement and progressive strength work.','নির্দেশিত চলাচল ও ধাপে ধাপে শক্তি বৃদ্ধির নমুনা।'],icon:'dumbbell'},
  {name:['Weight management','ওজন ব্যবস্থাপনা'],detail:['Explore sustainable activity and nutrition habits with qualified guidance.','বিশেষজ্ঞের নির্দেশনায় টেকসই চলাচল ও খাদ্যাভ্যাস গড়ুন।'],icon:'heart'},
  {name:['Preventive wellness','প্রতিরোধমূলক সুস্থতা'],detail:['Discuss activity routines, balance and everyday health goals.','চলাচলের অভ্যাস, ভারসাম্য ও দৈনন্দিন স্বাস্থ্য লক্ষ্য আলোচনা করুন।'],icon:'spark'},
]

function Wellness({lang}) {
  const t=pair=>choose(lang,pair)
  return <Section id="wellness" lang={lang} label={['18 / Fitness & wellness','১৮ / ফিটনেস ও সুস্থতা']} heading={['Keep moving,','চলতে থাকুন,']} accent={['feel your best.','ভালো থাকুন।']} intro={['Explore example wellness programs designed around sustainable movement and lifestyle goals.','টেকসই চলাচল ও জীবনযাপনের লক্ষ্যভিত্তিক সুস্থতার নমুনা কর্মসূচি দেখুন।']}>
    <div className="wellness-banner"><img src={fitness} alt={t(['Illustrative guided exercise session','নির্দেশিত ব্যায়ামের নমুনা'])} loading="lazy"/><div><p className="care-kicker">{t(['Build a sustainable routine','টেকসই রুটিন তৈরি করুন'])}</p><h3>{t(['Make movement part of your day.','চলাচলকে দৈনন্দিন জীবনের অংশ করুন।'])}</h3><Book lang={lang} service="Fitness & wellness"/><small>{t(['Illustrative image · Sample program','নমুনা চিত্র · নমুনা কর্মসূচি'])}</small></div></div>
    <div className="program-grid">{programs.map(item=><article className="care-card" key={item.icon}><span className="care-icon"><Mark name={item.icon}/></span><h3>{t(item.name)}</h3><p>{t(item.detail)}</p><a className="care-text-link" href="#contact">{t(['Discuss a program','কর্মসূচি নিয়ে আলোচনা করুন'])}<Arrow/></a></article>)}</div>
  </Section>
}

const library=[
  {id:'desk',type:'article',title:['A more comfortable desk routine','ডেস্কে আরামদায়ক কাজের অভ্যাস'],summary:['Think about changing positions and taking comfortable movement breaks during long periods of sitting.','দীর্ঘ সময় বসে থাকলে অবস্থান পরিবর্তন ও স্বাচ্ছন্দ্যপূর্ণ বিরতির কথা ভাবুন।'],body:[['Consider adjusting your workspace so you can change positions comfortably.','কাজের জায়গা এমনভাবে সাজানোর কথা ভাবুন যাতে সহজে অবস্থান বদলানো যায়।'],['Discuss persistent discomfort with a qualified clinician rather than forcing stretches.','দীর্ঘস্থায়ী অস্বস্তি হলে জোর করে স্ট্রেচ না করে বিশেষজ্ঞের পরামর্শ নিন।']],image:studio},
  {id:'activity',type:'article',title:['Setting a realistic activity goal','বাস্তবসম্মত সক্রিয়তার লক্ষ্য'],summary:['Choose an activity that matters to you and discuss how to approach it at a manageable pace.','আপনার গুরুত্বপূর্ণ একটি কাজ বেছে নিন এবং সহনীয় গতিতে করার উপায় আলোচনা করুন।'],body:[['Write down an everyday task you would like to do more confidently.','আরও আত্মবিশ্বাসের সঙ্গে করতে চান এমন একটি দৈনন্দিন কাজ লিখুন।'],['Ask your clinician how to monitor your response and adapt your plan.','প্রতিক্রিয়া পর্যবেক্ষণ ও পরিকল্পনা বদলানোর উপায় বিশেষজ্ঞকে জিজ্ঞাসা করুন।']],image:fitness},
  {id:'exercise',type:'guide',title:['Preparing for guided exercise','নির্দেশিত ব্যায়ামের প্রস্তুতি'],summary:['A short educational preview for discussing exercise readiness with your clinician.','বিশেষজ্ঞের সঙ্গে ব্যায়ামের প্রস্তুতি আলোচনার শিক্ষামূলক নমুনা।'],body:[['Ask what movements are appropriate for your situation before beginning a new program.','নতুন কর্মসূচি শুরুর আগে কোন চলাচল আপনার জন্য উপযোগী তা জিজ্ঞাসা করুন।'],['Stop if you experience new or worsening symptoms and seek appropriate clinical guidance.','নতুন বা বেড়ে যাওয়া উপসর্গ হলে থামুন ও উপযুক্ত পরামর্শ নিন।']],image:physio},
  {id:'visit',type:'guide',title:['What to bring to a first visit','প্রথম সাক্ষাতে কী আনবেন'],summary:['Prepare questions, relevant records and a description of your daily activities.','প্রশ্ন, প্রাসঙ্গিক রেকর্ড ও দৈনন্দিন কাজের বিবরণ প্রস্তুত করুন।'],body:[['Bring relevant medical information if you have it, and describe your goals.','প্রাসঙ্গিক চিকিৎসার তথ্য থাকলে আনুন ও লক্ষ্য বর্ণনা করুন।'],['Ask about the assessment process, fees and follow-up before making a decision.','সিদ্ধান্তের আগে মূল্যায়ন, ফি ও ফলো-আপ সম্পর্কে জিজ্ঞাসা করুন।']],image:consultation},
]

function Library({lang}) {
  const [filter,setFilter]=useState('all')
  const [active,setActive]=useState(library[0])
  const dialogRef=useRef(null)
  const t=pair=>choose(lang,pair)
  const filters=[['all',['All resources','সব রিসোর্স']],['article',['Articles','নিবন্ধ']],['guide',['Exercise & visit guides','ব্যায়াম ও সাক্ষাৎ গাইড']]]
  const visible=library.filter(item=>filter==='all'||item.type===filter)
  function open(item){setActive(item);dialogRef.current.showModal()}
  return <Section id="health-library" lang={lang} label={['19 / Health tips & exercise library','১৯ / স্বাস্থ্য টিপস ও ব্যায়াম লাইব্রেরি']} heading={['Learn more,','আরও জানুন,']} accent={['move wisely.','সচেতনভাবে চলুন।']} intro={['Browse sample educational resources and prepare questions for your clinician.','শিক্ষামূলক নমুনা পড়ুন ও বিশেষজ্ঞের জন্য প্রশ্ন প্রস্তুত করুন।']}>
    <div className="care-filters" role="group" aria-label={t(['Filter resources','রিসোর্স ফিল্টার'])}>{filters.map(([value,label])=><button type="button" key={value} aria-pressed={filter===value} onClick={()=>setFilter(value)}>{t(label)}</button>)}</div>
    <div className="library-grid" key={filter}>{visible.map(item=><article className="library-card" key={item.id}><div className="library-image"><img src={item.image} alt="" loading="lazy"/><span className="care-pill">{t(item.type==='article'?['Article · Sample','নিবন্ধ · নমুনা']:['Guide · Sample','গাইড · নমুনা'])}</span></div><div className="library-copy"><h3>{t(item.title)}</h3><p>{t(item.summary)}</p><button type="button" className="care-text-link" onClick={()=>open(item)}>{t(['Read resource','পড়ুন'])}<Arrow/></button></div></article>)}</div>
    <div className="library-video-note"><span className="care-icon"><Mark name="book"/></span><div><strong>{t(['Educational videos','শিক্ষামূলক ভিডিও'])}</strong><p>{t(['Play an illustrative care preview below. Specialist-approved exercise instructions will be added after clinical review.','নিচে সেবার নমুনা ভিডিও দেখুন। বিশেষজ্ঞের পর্যালোচনার পর অনুমোদিত ব্যায়ামের নির্দেশনা যোগ করা হবে।'])}</p></div></div>
    <div className="resource-video"><div><span className="care-pill">{t(['Video preview · AI-generated','ভিডিও নমুনা · এআই-নির্মিত'])}</span><h3>{t(['A look at movement care','চলাচল সেবার এক ঝলক'])}</h3><p>{t(['Illustrative promotional footage only, not a specialist-approved exercise lesson.','শুধু প্রচারমূলক নমুনা ফুটেজ, অনুমোদিত ব্যায়ামের পাঠ নয়।'])}</p></div><video controls playsInline preload="none" poster="https://res.cloudinary.com/oejkoyoi/video/upload/so_0,w_1000,q_auto,f_jpg/v1796207315/Untitled_video_7.jpg" src="https://res.cloudinary.com/oejkoyoi/video/upload/v1796207315/Untitled_video_7.mp4" aria-label={t(['Illustrative care video preview','সেবার নমুনা ভিডিও'])}/></div>
    <p className="care-note">{t(['General sample educational content, not individual medical advice. All resources need specialist approval before publication.','সাধারণ নমুনা শিক্ষামূলক তথ্য, ব্যক্তিগত চিকিৎসা পরামর্শ নয়। প্রকাশের আগে বিশেষজ্ঞের অনুমোদন প্রয়োজন।'])}</p>
    <dialog ref={dialogRef} className="care-reading" aria-labelledby="resource-title"><div className="reading-top"><span className="care-kicker">{t(['Sample educational resource','নমুনা শিক্ষামূলক রিসোর্স'])}</span><button type="button" className="care-round" onClick={()=>dialogRef.current.close()} aria-label={t(['Close resource','রিসোর্স বন্ধ করুন'])}>×</button></div><h2 id="resource-title">{t(active.title)}</h2><p>{t(active.summary)}</p>{active.body.map((paragraph,index)=><p key={index}>{t(paragraph)}</p>)}<p className="care-note">{t(['Pending clinical review.','বিশেষজ্ঞের পর্যালোচনা বাকি।'])}</p><button className="care-button" type="button" onClick={()=>dialogRef.current.close()}>{t(['Done','শেষ'])}</button></dialog>
  </Section>
}

const faqs=[
  [['What happens at my first visit?','প্রথম সাক্ষাতে কী হয়?'],['The proposed first visit includes a conversation about your needs and an appropriate assessment. The clinic will explain next steps.','প্রস্তাবিত প্রথম সাক্ষাতে আপনার প্রয়োজন নিয়ে আলোচনা ও উপযুক্ত মূল্যায়ন থাকবে। ক্লিনিক পরবর্তী ধাপ জানাবে।']],
  [['Do I need a referral?','রেফারেল লাগবে কি?'],['Referral requirements may depend on your condition and care pathway. Confirm with the clinic before visiting.','আপনার অবস্থা ও সেবার পদ্ধতি অনুযায়ী রেফারেল লাগতে পারে। ক্লিনিক থেকে নিশ্চিত করুন।']],
  [['How much does a session cost?','একটি সেশনের খরচ কত?'],['Fees have not been confirmed for this prototype. Please ask the clinic for current pricing before booking.','এই নমুনায় ফি নিশ্চিত নয়। বুকিংয়ের আগে ক্লিনিক থেকে বর্তমান মূল্য জেনে নিন।']],
  [['How many sessions will I need?','কতটি সেশন লাগতে পারে?'],['The number of sessions depends on assessment findings, goals and individual response. No fixed outcome or timeline is promised.','সেশনের সংখ্যা মূল্যায়ন, লক্ষ্য ও ব্যক্তিগত প্রতিক্রিয়ার উপর নির্ভর করে। নির্দিষ্ট ফলাফল বা সময়ের প্রতিশ্রুতি নেই।']],
  [['Can I request a female practitioner?','নারী বিশেষজ্ঞের অনুরোধ করতে পারি কি?'],['Yes, you can express that preference. Confirm practitioner availability and private arrangements with the clinic.','আপনি পছন্দ জানাতে পারেন। বিশেষজ্ঞের প্রাপ্যতা ও ব্যক্তিগত ব্যবস্থার বিষয়ে ক্লিনিক থেকে নিশ্চিত করুন।']],
  [['How do I request an appointment?','অ্যাপয়েন্টমেন্টের অনুরোধ কীভাবে করব?'],['Use the appointment button to try the demo form. It does not send a request or confirm a real visit.','নমুনা ফর্ম ব্যবহার করতে অ্যাপয়েন্টমেন্ট বাটন চাপুন। এটি প্রকৃত অনুরোধ পাঠায় না বা সাক্ষাৎ নিশ্চিত করে না।']],
]

function FAQ({lang}) {
  const [open,setOpen]=useState(0)
  const t=pair=>choose(lang,pair)
  return <Section id="faq" lang={lang} label={['20 / Frequently asked questions','২০ / সাধারণ জিজ্ঞাসা']} heading={['Good to','জেনে রাখা']} accent={['know.','ভালো।']} intro={['Find answers to common questions before your visit.','সাক্ষাতের আগে সাধারণ প্রশ্নের উত্তর জেনে নিন।']}>
    <div className="faq-layout"><div className="faq-side"><span className="care-icon"><Mark name="heart"/></span><h3>{t(['Still have a question?','আরও প্রশ্ন আছে?'])}</h3><p>{t(['Let’s start with a conversation about your care needs.','আপনার সেবার প্রয়োজন নিয়ে আলোচনা শুরু করুন।'])}</p><Book lang={lang}/></div><div className="faq-list">{faqs.map(([question,answer],i)=><article className={'faq-row '+(open===i?'is-open':'')} key={i}><h3><button type="button" aria-expanded={open===i} aria-controls={'faq-answer-'+i} id={'faq-question-'+i} onClick={()=>setOpen(value=>value===i?-1:i)}><span className="faq-num">0{i+1}</span><span>{t(question)}</span><span className="faq-plus" aria-hidden="true">+</span></button></h3><div id={'faq-answer-'+i} className="faq-answer" aria-labelledby={'faq-question-'+i} inert={open!==i} aria-hidden={open!==i}><div><p>{t(answer)}</p></div></div></article>)}</div></div>
  </Section>
}

export default function CareSections({lang}) {
  return <>
    <Technology lang={lang}/>
    <Approaches lang={lang}/>
    <Journey lang={lang}/>
    <WhyChoose lang={lang}/>
    <PrivacyCare lang={lang}/>
    <Gallery lang={lang}/>
    <Stories lang={lang}/>
    <Wellness lang={lang}/>
    <Library lang={lang}/>
    <FAQ lang={lang}/>
  </>
}
