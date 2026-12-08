import carePhoto from '../assets/services-care.webp'
import { Arrow } from './Icons.jsx'
import './Services.css'

const services = [
  ['Physiotherapy', 'Pain, stiffness and everyday movement', 'Tell us which movements feel difficult, when the discomfort started and what you would like to do more comfortably.'],
  ['Rehabilitation', 'Returning to activities after injury', 'Whether your goal is getting back to work, climbing stairs or playing sport, share the activity you want to return to.'],
  ['Fitness & wellness', 'Strength, balance and staying active', 'Discuss your current activity level and the kind of exercise routine that fits your day.'],
  ['Nutrition & weight management', 'Food habits and wellness goals', 'Ask about available nutrition support and how it can fit alongside your fitness goals.'],
]
const translations = [["ফিজিওথেরাপি","ব্যথা, জড়তা ও দৈনন্দিন চলাচল","কোন চলাচলে সমস্যা হয়, অস্বস্তি কবে শুরু হয়েছে এবং কী করতে চান তা জানান।"],["পুনর্বাসন","আঘাতের পর কাজে ফেরা","কাজ, সিঁড়ি ওঠা বা খেলাধুলায় ফেরার লক্ষ্য জানান।"],["ফিটনেস ও সুস্থতা","শক্তি, ভারসাম্য ও সক্রিয় জীবন","আপনার বর্তমান সক্রিয়তা ও দৈনন্দিন ব্যায়ামের অভ্যাস নিয়ে আলোচনা করুন।"],["পুষ্টি ও ওজন ব্যবস্থাপনা","খাদ্যাভ্যাস ও সুস্থতার লক্ষ্য","পুষ্টি সহায়তা ও ফিটনেসের সঙ্গে তার সমন্বয় সম্পর্কে জানুন।"]]
const enquire = (event, service) => { event.preventDefault(); window.dispatchEvent(new CustomEvent('apfc:appointment', { detail: { service } })) }

export default function Services({ lang = 'en' }) {
  const t = (en,bn) => lang === 'bn' ? bn : en
  return <section className="apfc-services" id="services" aria-labelledby="services-title">
    <div className="svc-banner">
      <img src={carePhoto} alt={t("Illustration of a physiotherapist observing a seated shoulder exercise","কাঁধের ব্যায়াম পর্যবেক্ষণরত ফিজিওথেরাপিস্টের নমুনা চিত্র")} loading="lazy" width="1500" height="768"/>
      <div className="svc-copy">
        <p className="svc-label">{t("Our services","আমাদের সেবাসমূহ")}</p>
        <h2 id="services-title">{t('Movement','চলাচল')}<br/>{t('& recovery care','ও পুনর্বাসন সেবা')}</h2>
        <p>{t("Explore physiotherapy, rehabilitation and everyday fitness at Advanced Physiotherapy and Fitness Care.","এপিএফসিতে ফিজিওথেরাপি, পুনর্বাসন ও দৈনন্দিন ফিটনেস সেবা সম্পর্কে জানুন।")}</p>
        <a href="#contact" onClick={event => enquire(event, 'Consultation')}>{t("Ask about a service ","সেবা সম্পর্কে জানুন ")}<Arrow /></a>
      </div>
    </div>
    <div className="svc-grid">
      {services.map(([name, summary, detail],index) => <details key={name} className="svc-card">
        <summary><span><strong>{t(name,translations[index][0])}</strong><small>{t(summary,translations[index][1])}</small></span><span className="svc-toggle" aria-hidden="true"/></summary>
        <div className="svc-more"><p>{t(detail,translations[index][2])}</p><a href="#contact" onClick={event => enquire(event, name)}>{t("Enquire about this service ","এই সেবা সম্পর্কে জানুন ")}<Arrow /></a></div>
      </details>)}
    </div>
  </section>
}
