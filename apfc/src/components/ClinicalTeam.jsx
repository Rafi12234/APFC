import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'
import consultationPhoto from '../assets/consultation.webp'
import physiotherapyPhoto from '../assets/services-care.webp'
import rehabilitationPhoto from '../assets/rehab.webp'
import fitnessPhoto from '../assets/fitness.webp'
import './ClinicalTeam.css'

const careAreas = [
  {
    title: 'Physiotherapy', name: 'Nusrat Jahan', role: 'Musculoskeletal Physiotherapist', qualifications: 'BSc in Physiotherapy', experience: '7 years', expertise: 'Neck, shoulder and back rehabilitation',
    image: physiotherapyPhoto,
    description: 'Discuss pain, stiffness and movement difficulties with the physiotherapy team.',
  },
  {
    title: 'Rehabilitation', name: 'Tanvir Ahmed', role: 'Sports Rehabilitation Specialist', qualifications: 'MSc in Sports Rehabilitation', experience: '6 years', expertise: 'Sports injuries and mobility',
    image: rehabilitationPhoto,
    description: 'Explore support for returning to daily activities, work or sport after an injury.',
  },
  {
    title: 'Fitness & wellness', name: 'Sadia Rahman', role: 'Fitness & Wellness Coach', qualifications: 'BSc in Exercise Science', experience: '5 years', expertise: 'Strength and balance',
    image: fitnessPhoto,
    description: 'Ask about exercise support, strength, balance and your personal fitness goals.',
  },
  {
    title: 'Consultation', name: 'Farhana Islam', role: 'Clinical Physiotherapist', qualifications: 'MSc in Physiotherapy', experience: '8 years', expertise: 'Assessment and rehabilitation',
    image: consultationPhoto,
    description: 'Start with a conversation about your needs and the care options available at APFC.',
  },
]

const profileBn = [["নুসরাত জাহান","মাস্কুলোস্কেলেটাল ফিজিওথেরাপিস্ট","ফিজিওথেরাপিতে বিএসসি","৭ বছর","ঘাড়, কাঁধ ও পিঠের পুনর্বাসন","ব্যথা, জড়তা ও চলাচলের সমস্যা নিয়ে আলোচনা করুন।"],["তানভীর আহমেদ","ক্রীড়া পুনর্বাসন বিশেষজ্ঞ","ক্রীড়া পুনর্বাসনে এমএসসি","৬ বছর","ক্রীড়াজনিত আঘাত ও চলনক্ষমতা","আঘাতের পর দৈনন্দিন কাজে ফেরার সহায়তা সম্পর্কে জানুন।"],["সাদিয়া রহমান","ফিটনেস ও সুস্থতা কোচ","ব্যায়াম বিজ্ঞানে বিএসসি","৫ বছর","শক্তি ও ভারসাম্য","ব্যায়াম, শক্তি, ভারসাম্য ও ফিটনেসের লক্ষ্য নিয়ে আলোচনা করুন।"],["ফারহানা ইসলাম","ক্লিনিক্যাল ফিজিওথেরাপিস্ট","ফিজিওথেরাপিতে এমএসসি","৮ বছর","মূল্যায়ন ও পুনর্বাসন","আপনার চাহিদা ও সম্ভাব্য সেবা নিয়ে আলোচনা শুরু করুন।"]]
const serviceBn = { 'Chief consultant':'প্রধান বিশেষজ্ঞ', 'Physiotherapy':'ফিজিওথেরাপি', 'Rehabilitation':'পুনর্বাসন', 'Fitness & wellness':'ফিটনেস ও সুস্থতা', 'Nutrition & weight management':'পুষ্টি ও ওজন ব্যবস্থাপনা', 'Consultation':'পরামর্শ' }
const serviceOptions = ['Chief consultant', ...careAreas.map(area=>area.title), 'Nutrition & weight management']
const visitSteps = ['Care area', 'Preferred time', 'Review']

function AppointmentEnquiry({ dialogRef, service, setService, lang }) {
  const bn = lang === 'bn'
  const t = (en,bangla) => bn ? bangla : en
  const timeBn = { 'Any time':'যেকোনো সময়', Morning:'সকাল', Afternoon:'দুপুর', Evening:'সন্ধ্যা' }
  const [step, setStep] = useState(0)
  const [date, setDate] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [complete, setComplete] = useState(false)
  const [time, setTime] = useState('Any time')
  const close = () => dialogRef.current.close()
  const reset = () => {
    setStep(0)
    setName('')
    setPhone('')
    setComplete(false)
    setDate('')
    setTime('Any time')
  }


  return (
    <dialog className="team-dialog" ref={dialogRef} onClose={reset} aria-labelledby="enquiry-title" lang={lang}>
      <div className="team-dialog-inner">
        <div className="team-dialog-top">
          <ol className="visit-steps">
            {visitSteps.map((label, index) => (
              <li key={label} aria-current={step === index ? 'step' : undefined}>
                <span>{index + 1}</span>{t(label,['সেবা নির্বাচন','সময়ের পছন্দ','পর্যালোচনা'][index])}
              </li>
            ))}
          </ol>
          <button className="dialog-close" type="button" onClick={close} aria-label={t('Close appointment enquiry','অ্যাপয়েন্টমেন্ট বন্ধ করুন')}>×</button>
        </div>
        <h2 id="enquiry-title">{t(['Request a consultation', 'Choose a preferred time', 'Review your enquiry'][step],['পরামর্শের অনুরোধ','পছন্দের সময় নির্বাচন','অনুরোধ পর্যালোচনা'][step])}</h2>
        <p className="dialog-hint">{t("Frontend demo only. Use sample details; nothing is sent or stored.","শুধু ফ্রন্টএন্ড নমুনা। নমুনা তথ্য ব্যবহার করুন; কোনো তথ্য পাঠানো বা সংরক্ষণ করা হয় না।")}</p>
        {complete ? <div role="status" className="demo-success"><h3>{t("Demo request complete","নমুনা অনুরোধ সম্পন্ন")}</h3><p>{t("No actual appointment has been booked.","প্রকৃত অ্যাপয়েন্টমেন্ট বুক করা হয়নি।")}</p><button className="team-primary" onClick={close} type="button">{t('Done','শেষ')}</button></div> : <form onSubmit={event => { event.preventDefault(); if (step < 2) setStep(value => value + 1); else setComplete(true) }}>
        <div className="visit-fields">
          {step === 0 && <><label>{t('Care area','সেবার ধরন')}
            <select value={service} onChange={event => setService(event.target.value)}>
              {serviceOptions.map(option => <option value={option} key={option}>{t(option,serviceBn[option])}</option>)}
            </select>
          </label><label>{t("Patient name (sample)","রোগীর নাম (নমুনা)")}<input required minLength={2} maxLength={80} value={name} onChange={event=>setName(event.target.value)} autoComplete="off" placeholder={t('Sample Patient','নমুনা রোগী')} /></label><label>{t("Phone (sample)","ফোন (নমুনা)")}<input type="tel" required pattern="[0-9]{7,15}" value={phone} onChange={event=>setPhone(event.target.value)} autoComplete="off" placeholder="01000000000" /></label></>}
          {step === 1 && <>
            <label>{t("Preferred date (optional)","পছন্দের তারিখ (ঐচ্ছিক)")}
              <input type="date" min={new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())} value={date} onChange={event => setDate(event.target.value)} />
            </label>
            <fieldset>
              <legend>{t('Preferred time','পছন্দের সময়')}</legend>
              <div className="time-options">
                {['Any time', 'Morning', 'Afternoon', 'Evening'].map(option => (
                  <label key={option}><input type="radio" name="preferred-time" value={option} checked={time === option} onChange={() => setTime(option)} /><span>{t(option,timeBn[option])}</span></label>
                ))}
              </div>
            </fieldset>
            <p className="dialog-hint">{t("These are preferences, not confirmed appointment slots.","এগুলো পছন্দের সময়, নিশ্চিত অ্যাপয়েন্টমেন্ট নয়।")}</p>
          </>}
          {step === 2 && <dl className="visit-review">
            <div><dt>{t('Patient','রোগী')}</dt><dd>{name}</dd></div><div><dt>{t('Phone','ফোন')}</dt><dd>{phone}</dd></div><div><dt>{t('Care area','সেবার ধরন')}</dt><dd>{t(service,serviceBn[service] || service)}</dd></div>
            <div><dt>{t('Preferred date','পছন্দের তারিখ')}</dt><dd>{date || t('Flexible','সুবিধামতো')}</dd></div>
            <div><dt>{t('Preferred time','পছন্দের সময়')}</dt><dd>{t(time,timeBn[time])}</dd></div>
          </dl>}
          {step === 2 && <p className="dialog-hint">{t("Submit to preview the confirmation screen. No data is transmitted.","নিশ্চিতকরণ স্ক্রিন দেখতে নমুনা অনুরোধ জমা দিন। কোনো তথ্য পাঠানো হয় না।")}</p>}
        </div>
        <div className="dialog-actions">
          {step > 0 && <button className="team-secondary" type="button" onClick={() => setStep(value => value - 1)}>{t('Back','আগে যান')}</button>}
          {step < visitSteps.length - 1
            ? <button className="team-primary" type="submit">{t('Continue','পরবর্তী')} <Arrow diagonal={false} /></button>
            : <button className="team-primary" type="submit">{t('Submit demo enquiry','নমুনা অনুরোধ জমা দিন')} <Arrow /></button>}
        </div>
        </form>}
      </div>
    </dialog>
  )
}

export default function ClinicalTeam({ children, lang='en' }) {
  const bn = lang === 'bn'
  const t = (en,bangla) => bn ? bangla : en
  const [active, setActive] = useState(0)
  const [service, setService] = useState('Chief consultant')
  const dialogRef = useRef(null)

  function requestVisit(area) {
    setService(area)
    if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
  }

  useEffect(() => {
    function openEnquiry(event) {
      const area = event.detail?.service
      setService(serviceOptions.includes(area) ? area : 'Consultation')
      if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
    }
    window.addEventListener('apfc:appointment', openEnquiry)
    return () => window.removeEventListener('apfc:appointment', openEnquiry)
  }, [])

  return (
    <>
      <section id="chief-consultant" className="chief-section" aria-labelledby="chief-title">
        <div className="chief-layout">
          <div className="chief-copy">
            <div className="chief-intro">
              <p className="team-label">{t('Chief consultant','প্রধান বিশেষজ্ঞ')}</p>
              <h2 id="chief-title">{t('Meet','পরিচিত হোন')} <em>{t('Dr. Arif Hasan.','ডা. আরিফ হাসান।')}</em></h2>
              <p><strong>{t("Chief Physiotherapy Consultant · Sample profile","প্রধান ফিজিওথেরাপি বিশেষজ্ঞ · নমুনা প্রোফাইল")}</strong></p><p>{t("BSc in Physiotherapy · MSc in Rehabilitation Science · 12 years of experience","ফিজিওথেরাপিতে বিএসসি · পুনর্বাসন বিজ্ঞানে এমএসসি · ১২ বছরের অভিজ্ঞতা")}</p><p>{t("Areas of expertise: musculoskeletal rehabilitation, spine and joint care, sports injury recovery.","বিশেষ দক্ষতা: মাস্কুলোস্কেলেটাল পুনর্বাসন, মেরুদণ্ড ও জয়েন্টের যত্ন, ক্রীড়াজনিত আঘাত।")}</p>
              <div className="chief-actions">
                <button className="team-primary" onClick={() => requestVisit('Chief consultant')} type="button">{t('Request a consultation','পরামর্শের অনুরোধ')} <Arrow /></button>
                <a className="team-secondary" href="#specialists">{t("Explore specialist care","বিশেষজ্ঞ সেবা দেখুন")}</a>
              </div>
            </div>
            <div className="chief-notes">
              <div><h3>{t("Your concerns","আপনার সমস্যা")}</h3><p>{t("Talk about what feels difficult and how it affects your routine.","কোন কাজ কঠিন লাগে ও দৈনন্দিন জীবনে কী প্রভাব পড়ে তা জানান।")}</p></div>
              <div><h3>{t("Your goals","আপনার লক্ষ্য")}</h3><p>{t("Discuss the activities you want to return to.","যেসব কাজে ফিরতে চান তা নিয়ে আলোচনা করুন।")}</p></div>
            </div>
          </div>
          <figure className="chief-photo">
            <img src={consultationPhoto} alt="Illustration of a physiotherapy consultation" loading="lazy" />
            <figcaption>{t("Illustrative photograph · Not actual staff","নমুনা ছবি · প্রকৃত কর্মী নয়")}</figcaption>
          </figure>
        </div>
      </section>
      <section id="specialists" className="specialists-section" aria-labelledby="specialists-title">
        <div className="specialists-heading">
          <div><p className="team-label">{t('Our specialists','আমাদের বিশেষজ্ঞ')}</p><h2 id="specialists-title">{t('Find the right','খুঁজে নিন')} <em>{t('care.','উপযুক্ত সেবা।')}</em></h2></div>
          <p>{t("Explore example specialist profiles and choose a demo consultation.","নমুনা বিশেষজ্ঞ প্রোফাইল দেখে পরামর্শের অনুরোধ করুন।")}</p>
        </div>
        <div className="specialist-cards">
          {careAreas.map((area, index) => (
            <article key={area.title} className={active === index ? 'specialist-card is-active' : 'specialist-card'}>
              <img src={area.image} alt="" loading="lazy" decoding="async" />
              <button type="button" className="specialist-toggle" onClick={() => setActive(index)} aria-expanded={active === index} aria-controls={'specialist-details-' + index}>
                <span className="specialist-title">{t(area.name,profileBn[index][0])}</span>
                <span className="specialist-expand" aria-hidden="true">{active === index ? '−' : '+'}</span>
              </button>
              <div className="specialist-details" id={'specialist-details-' + index} aria-hidden={active !== index} inert={active !== index ? true : undefined}>
                <div className="specialist-details-inner">
                  <div className="specialist-expanded-name" aria-hidden="true">{t(area.name,profileBn[index][0])}</div>
                <h3>{t(area.role,profileBn[index][1])}</h3><p>{t(area.qualifications,profileBn[index][2])} · {t(area.experience,profileBn[index][3])}</p><p><strong>{t('Expertise:','বিশেষ দক্ষতা:')}</strong> {t(area.expertise,profileBn[index][4])}</p><p>{t(area.description,profileBn[index][5])}</p>
                <button type="button" tabIndex={active === index ? 0 : -1} onClick={() => requestVisit(area.title)}>{t('Request a visit','সাক্ষাতের অনুরোধ')} <Arrow /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="team-photo-note">{t("All names, qualifications and experience are fictional demo content. Images do not depict the named people.","সব নাম, যোগ্যতা ও অভিজ্ঞতা কাল্পনিক নমুনা। ছবিতে উল্লিখিত ব্যক্তিরা নেই।")}</p>
      </section>
      {children}
      <section id="contact" className="apfc-contact" aria-labelledby="contact-title">
        <div className="specialists-heading"><div><p className="team-label">{t('Appointment & contact · Demo','অ্যাপয়েন্টমেন্ট ও যোগাযোগ · নমুনা')}</p><h2 id="contact-title">{t('Plan your','পরিকল্পনা করুন')} <em>{t('visit.','সাক্ষাতের।')}</em></h2></div><p>{t("Explore the frontend appointment experience using sample details.","নমুনা তথ্য দিয়ে ফ্রন্টএন্ড অ্যাপয়েন্টমেন্টের অভিজ্ঞতা নিন।")}</p></div>
        <div className="contact-layout"><div className="contact-info"><h3>{t("Contact APFC","এপিএফসির সঙ্গে যোগাযোগ")}</h3><dl className="visit-review"><div><dt>{t('Address','ঠিকানা')}</dt><dd>{t('House 12, Road 3 (sample), Joydebpur, Gazipur','বাড়ি ১২, রোড ৩ (নমুনা), জয়দেবপুর, গাজীপুর')}</dd></div><div><dt>{t('Hours','সময়')}</dt><dd>{t('Sat–Thu, 9 AM–8 PM (sample)','শনি–বৃহঃ, সকাল ৯টা–রাত ৮টা (নমুনা)')}</dd></div><div><dt>{t('Phone / WhatsApp','ফোন / হোয়াটসঅ্যাপ')}</dt><dd>+880 1XXX-XXXXXX (placeholder)</dd></div><div><dt>{t('Email','ইমেইল')}</dt><dd>appointments@example.com (sample)</dd></div></dl><button className="team-primary" type="button" onClick={()=>requestVisit('Consultation')}>{t('Request appointment','অ্যাপয়েন্টমেন্টের অনুরোধ')} <Arrow /></button><p className="team-photo-note">{t("Live contact links require verified clinic details.","সক্রিয় যোগাযোগের লিংকের জন্য ক্লিনিকের যাচাইকৃত তথ্য প্রয়োজন।")}</p></div><div className="contact-map"><iframe title="Approximate location: Joydebpur, Gazipur" src="https://maps.google.com/maps?q=Joydebpur%2C%20Gazipur%2C%20Bangladesh&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><p>{t('Approximate area only · ','শুধু আনুমানিক এলাকা · ')}<a href="https://www.google.com/maps/search/?api=1&query=Joydebpur%2C%20Gazipur" target="_blank" rel="noopener noreferrer">{t('Open map ↗','ম্যাপ খুলুন ↗')}</a></p></div></div>
        <AppointmentEnquiry dialogRef={dialogRef} service={service} setService={setService} lang={lang} />
      </section>
    </>
  )
}
