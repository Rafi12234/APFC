import carePhoto from '../assets/services-care.webp'
import { Arrow } from './Icons.jsx'
import './Services.css'

const services = [
  ['Physiotherapy', 'Pain, stiffness and everyday movement', 'Tell us which movements feel difficult, when the discomfort started and what you would like to do more comfortably.'],
  ['Rehabilitation', 'Returning to activities after injury', 'Whether your goal is getting back to work, climbing stairs or playing sport, share the activity you want to return to.'],
  ['Fitness & wellness', 'Strength, balance and staying active', 'Discuss your current activity level and the kind of exercise routine that fits your day.'],
  ['Nutrition & weight management', 'Food habits and wellness goals', 'Ask about available nutrition support and how it can fit alongside your fitness goals.'],
]
const enquiry = name => 'mailto:apfc.gazipur@gmail.com?subject=' + encodeURIComponent('APFC enquiry — ' + name)

export default function Services() {
  return <section className="apfc-services" id="services" aria-labelledby="services-title">
    <div className="svc-banner">
      <img src={carePhoto} alt="Illustration of a physiotherapist observing a seated shoulder exercise" loading="lazy" width="1500" height="768"/>
      <div className="svc-copy">
        <p className="svc-label">Our services</p>
        <h2 id="services-title">Movement<br/>&amp; recovery care</h2>
        <p>Explore physiotherapy, rehabilitation and everyday fitness at Advanced Physiotherapy and Fitness Care.</p>
        <a href={enquiry('Choosing a service')}>Ask about a service <Arrow /></a>
      </div>
    </div>
    <div className="svc-grid">
      {services.map(([name, summary, detail]) => <details key={name} className="svc-card">
        <summary><span><strong>{name}</strong><small>{summary}</small></span><span className="svc-toggle" aria-hidden="true"/></summary>
        <div className="svc-more"><p>{detail}</p><a href={enquiry(name)}>Enquire about this service <Arrow /></a></div>
      </details>)}
    </div>
  </section>
}
