import { useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'
import consultationPhoto from '../assets/consultation.webp'
import physiotherapyPhoto from '../assets/services-care.webp'
import rehabilitationPhoto from '../assets/rehab.webp'
import fitnessPhoto from '../assets/fitness.webp'
import './ClinicalTeam.css'

const careAreas = [
  {
    title: 'Physiotherapy',
    image: physiotherapyPhoto,
    description: 'Discuss pain, stiffness and movement difficulties with the physiotherapy team.',
  },
  {
    title: 'Rehabilitation',
    image: rehabilitationPhoto,
    description: 'Explore support for returning to daily activities, work or sport after an injury.',
  },
  {
    title: 'Fitness & wellness',
    image: fitnessPhoto,
    description: 'Ask about exercise support, strength, balance and your personal fitness goals.',
  },
  {
    title: 'Consultation',
    image: consultationPhoto,
    description: 'Start with a conversation about your needs and the care options available at APFC.',
  },
]

const visitSteps = ['Care area', 'Preferred time', 'Review']

function AppointmentEnquiry({ dialogRef, service, setService }) {
  const [step, setStep] = useState(0)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('Any time')
  const close = () => dialogRef.current.close()
  const reset = () => {
    setStep(0)
    setDate('')
    setTime('Any time')
  }
  const emailBody = [
    'Hello APFC, I would like to enquire about an appointment.',
    'Care area: ' + service,
    'Preferred date: ' + (date || 'Flexible'),
    'Preferred time: ' + time,
    'Please let me know the available appointment options.',
  ].join('\n')
  const emailLink = 'mailto:apfc.gazipur@gmail.com?subject=' + encodeURIComponent('Appointment enquiry — ' + service) + '&body=' + encodeURIComponent(emailBody)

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
        <p className="dialog-hint">APFC · Joydebpur, Gazipur</p>
        <div className="visit-fields">
          {step === 0 && <label>Care area
            <select value={service} onChange={event => setService(event.target.value)}>
              <option>Chief consultant</option>
              {careAreas.map(area => <option key={area.title}>{area.title}</option>)}
            </select>
          </label>}
          {step === 1 && <>
            <label>Preferred date (optional)
              <input type="date" value={date} onChange={event => setDate(event.target.value)} />
            </label>
            <fieldset>
              <legend>Preferred time</legend>
              <div className="time-options">
                {['Any time', 'Morning', 'Afternoon', 'Evening'].map(option => (
                  <label key={option}><input type="radio" name="preferred-time" value={option} checked={time === option} onChange={() => setTime(option)} /><span>{option}</span></label>
                ))}
              </div>
            </fieldset>
            <p className="dialog-hint">The clinic will confirm available times after receiving your enquiry.</p>
          </>}
          {step === 2 && <dl className="visit-review">
            <div><dt>Care area</dt><dd>{service}</dd></div>
            <div><dt>Preferred date</dt><dd>{date || 'Flexible'}</dd></div>
            <div><dt>Preferred time</dt><dd>{time}</dd></div>
          </dl>}
          {step === 2 && <p className="dialog-hint">Continue to your email app to send your request to APFC.</p>}
        </div>
        <div className="dialog-actions">
          {step > 0 && <button className="team-secondary" type="button" onClick={() => setStep(value => value - 1)}>Back</button>}
          {step < visitSteps.length - 1
            ? <button className="team-primary" type="button" onClick={() => setStep(value => value + 1)}>Continue <Arrow diagonal={false} /></button>
            : <a className="team-primary" href={emailLink}>Open email <Arrow /></a>}
        </div>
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
              <h2 id="chief-title">Your care starts with <em>a conversation.</em></h2>
              <p>Discuss your movement concerns, daily activities and recovery goals with APFC. Find out how the clinic can help you plan your next steps.</p>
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
            <figcaption>Illustrative photograph · APFC consultation</figcaption>
          </figure>
        </div>
      </section>
      <section id="specialists" className="specialists-section" aria-labelledby="specialists-title">
        <div className="specialists-heading">
          <div><p className="team-label">Our specialists</p><h2 id="specialists-title">Find the right <em>care.</em></h2></div>
          <p>Explore APFC care areas and choose a consultation to discuss your needs.</p>
        </div>
        <div className="specialist-cards">
          {careAreas.map((area, index) => (
            <article key={area.title} className={active === index ? 'specialist-card is-active' : 'specialist-card'}>
              <img src={area.image} alt="" loading="lazy" />
              <button type="button" className="specialist-toggle" onClick={() => setActive(index)} aria-expanded={active === index} aria-controls={'specialist-details-' + index}>
                <span className="specialist-title">{area.title}</span>
                <span className="specialist-expand" aria-hidden="true">{active === index ? '−' : '+'}</span>
              </button>
              <div className="specialist-details" id={'specialist-details-' + index} hidden={active !== index}>
                <p>{area.description}</p>
                <button type="button" onClick={() => requestVisit(area.title)}>Request a visit <Arrow /></button>
              </div>
            </article>
          ))}
        </div>
        <p className="team-photo-note">Illustrative care photographs.</p>
        <AppointmentEnquiry dialogRef={dialogRef} service={service} setService={setService} />
      </section>
    </>
  )
}
