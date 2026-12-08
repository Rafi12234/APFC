import { useRef, useState } from 'react'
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

const visitSteps = ['Care area', 'Preferred time', 'Review']

function AppointmentEnquiry({ dialogRef, service, setService }) {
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
    <dialog className="team-dialog" ref={dialogRef} onClose={reset} aria-labelledby="enquiry-title">
      <div className="team-dialog-inner">
        <div className="team-dialog-top">
          <ol className="visit-steps">
            {visitSteps.map((label, index) => (
              <li key={label} aria-current={step === index ? 'step' : undefined}>
                <span>{index + 1}</span>{label}
              </li>
            ))}
          </ol>
          <button className="dialog-close" type="button" onClick={close} aria-label="Close appointment enquiry">×</button>
        </div>
        <h2 id="enquiry-title">{['Request a consultation', 'Choose a preferred time', 'Review your enquiry'][step]}</h2>
        <p className="dialog-hint">Frontend demo only. Use sample details; nothing is sent or stored.</p>
        {complete ? <div role="status" className="demo-success"><h3>Demo request complete</h3><p>No actual appointment has been booked.</p><button className="team-primary" onClick={close} type="button">Done</button></div> : <form onSubmit={event => { event.preventDefault(); if (step < 2) setStep(value => value + 1); else setComplete(true) }}>
        <div className="visit-fields">
          {step === 0 && <><label>Care area
            <select value={service} onChange={event => setService(event.target.value)}>
              <option>Chief consultant</option>
              {careAreas.map(area => <option key={area.title}>{area.title}</option>)}
            </select>
          </label><label>Patient name (sample)<input required minLength={2} maxLength={80} value={name} onChange={event=>setName(event.target.value)} autoComplete="off" placeholder="Sample Patient" /></label><label>Phone (sample)<input type="tel" required pattern="[0-9]{7,15}" value={phone} onChange={event=>setPhone(event.target.value)} autoComplete="off" placeholder="01000000000" /></label></>}
          {step === 1 && <>
            <label>Preferred date (optional)
              <input type="date" min={new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())} value={date} onChange={event => setDate(event.target.value)} />
            </label>
            <fieldset>
              <legend>Preferred time</legend>
              <div className="time-options">
                {['Any time', 'Morning', 'Afternoon', 'Evening'].map(option => (
                  <label key={option}><input type="radio" name="preferred-time" value={option} checked={time === option} onChange={() => setTime(option)} /><span>{option}</span></label>
                ))}
              </div>
            </fieldset>
            <p className="dialog-hint">These are preferences, not confirmed appointment slots.</p>
          </>}
          {step === 2 && <dl className="visit-review">
            <div><dt>Patient</dt><dd>{name}</dd></div><div><dt>Phone</dt><dd>{phone}</dd></div><div><dt>Care area</dt><dd>{service}</dd></div>
            <div><dt>Preferred date</dt><dd>{date || 'Flexible'}</dd></div>
            <div><dt>Preferred time</dt><dd>{time}</dd></div>
          </dl>}
          {step === 2 && <p className="dialog-hint">Submit to preview the confirmation screen. No data is transmitted.</p>}
        </div>
        <div className="dialog-actions">
          {step > 0 && <button className="team-secondary" type="button" onClick={() => setStep(value => value - 1)}>Back</button>}
          {step < visitSteps.length - 1
            ? <button className="team-primary" type="submit">Continue <Arrow diagonal={false} /></button>
            : <button className="team-primary" type="submit">Submit demo enquiry <Arrow /></button>}
        </div>
        </form>}
      </div>
    </dialog>
  )
}

export default function ClinicalTeam() {
  const [active, setActive] = useState(0)
  const [service, setService] = useState('Chief consultant')
  const dialogRef = useRef(null)

  function requestVisit(area) {
    setService(area)
    dialogRef.current.showModal()
  }

  return (
    <>
      <section id="chief-consultant" className="chief-section" aria-labelledby="chief-title">
        <div className="chief-layout">
          <div className="chief-copy">
            <div className="chief-intro">
              <p className="team-label">Chief consultant</p>
              <h2 id="chief-title">Meet <em>Dr. Arif Hasan.</em></h2>
              <p><strong>Chief Physiotherapy Consultant · Sample profile</strong></p><p>BSc in Physiotherapy · MSc in Rehabilitation Science · 12 years of experience</p><p>Areas of expertise: musculoskeletal rehabilitation, spine and joint care, sports injury recovery.</p>
              <div className="chief-actions">
                <button className="team-primary" onClick={() => requestVisit('Chief consultant')} type="button">Request a consultation <Arrow /></button>
                <a className="team-secondary" href="#specialists">Explore specialist care</a>
              </div>
            </div>
            <div className="chief-notes">
              <div><h3>Your concerns</h3><p>Talk about what feels difficult and how it affects your routine.</p></div>
              <div><h3>Your goals</h3><p>Discuss the activities you want to return to.</p></div>
            </div>
          </div>
          <figure className="chief-photo">
            <img src={consultationPhoto} alt="Illustration of a physiotherapy consultation" loading="lazy" />
            <figcaption>Illustrative photograph · Not actual staff</figcaption>
          </figure>
        </div>
      </section>
      <section id="specialists" className="specialists-section" aria-labelledby="specialists-title">
        <div className="specialists-heading">
          <div><p className="team-label">Our specialists</p><h2 id="specialists-title">Find the right <em>care.</em></h2></div>
          <p>Explore example specialist profiles and choose a demo consultation.</p>
        </div>
        <div className="specialist-cards">
          {careAreas.map((area, index) => (
            <article key={area.title} className={active === index ? 'specialist-card is-active' : 'specialist-card'}>
              <img src={area.image} alt="" loading="lazy" />
              <button type="button" className="specialist-toggle" onClick={() => setActive(index)} aria-expanded={active === index} aria-controls={'specialist-details-' + index}>
                <span className="specialist-title">{area.name}</span>
                <span className="specialist-expand" aria-hidden="true">{active === index ? '−' : '+'}</span>
              </button>
              <div className="specialist-details" id={'specialist-details-' + index} hidden={active !== index}>
                <h3>{area.role}</h3><p>{area.qualifications} · {area.experience}</p><p><strong>Expertise:</strong> {area.expertise}</p><p>{area.description}</p>
                <button type="button" onClick={() => requestVisit(area.title)}>Request a visit <Arrow /></button>
              </div>
            </article>
          ))}
        </div>
        <p className="team-photo-note">All names, qualifications and experience are fictional demo content. Images do not depict the named people.</p>
      </section>
      <section id="contact" className="apfc-contact" aria-labelledby="contact-title">
        <div className="specialists-heading"><div><p className="team-label">Appointment &amp; contact · Demo</p><h2 id="contact-title">Plan your <em>visit.</em></h2></div><p>Explore the frontend appointment experience using sample details.</p></div>
        <div className="contact-layout"><div className="contact-info"><h3>Contact APFC</h3><dl className="visit-review"><div><dt>Address</dt><dd>House 12, Road 3 (sample), Joydebpur, Gazipur</dd></div><div><dt>Hours</dt><dd>Sat–Thu, 9 AM–8 PM (sample)</dd></div><div><dt>Phone / WhatsApp</dt><dd>+880 1XXX-XXXXXX (placeholder)</dd></div><div><dt>Email</dt><dd>appointments@example.com (sample)</dd></div></dl><button className="team-primary" type="button" onClick={()=>requestVisit('Consultation')}>Request appointment <Arrow /></button><p className="team-photo-note">Live contact links require verified clinic details.</p></div><div className="contact-map"><iframe title="Approximate location: Joydebpur, Gazipur" src="https://maps.google.com/maps?q=Joydebpur%2C%20Gazipur%2C%20Bangladesh&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><p>Approximate area only · <a href="https://www.google.com/maps/search/?api=1&query=Joydebpur%2C%20Gazipur" target="_blank" rel="noopener noreferrer">Open map ↗</a></p></div></div>
        <AppointmentEnquiry dialogRef={dialogRef} service={service} setService={setService} />
      </section>
    </>
  )
}
