import { Arrow } from './Icons.jsx'
import './Conditions.css'

const concerns = [
  ['Neck pain & stiffness', 'Discomfort when turning your head or sitting at a desk.'],
  ['Shoulder discomfort', 'Difficulty reaching overhead or moving your arm comfortably.'],
  ['Elbow & wrist discomfort', 'Discomfort with gripping, lifting or using your hands.'],
  ['Lower back pain', 'Stiffness or discomfort when sitting, standing or bending.'],
  ['Hip & knee discomfort', 'Difficulty with stairs, walking or getting up from a chair.'],
  ['Ankle & foot discomfort', 'Discomfort when walking, balancing or returning to activity.'],
]

const translations = [["ঘাড়ের ব্যথা ও জড়তা","মাথা ঘোরানো বা ডেস্কে বসে অস্বস্তি।"],["কাঁধের অস্বস্তি","মাথার ওপর হাত তোলা বা হাত নাড়াতে অসুবিধা।"],["কনুই ও কবজির অস্বস্তি","ধরা, তোলা বা হাত ব্যবহারে অস্বস্তি।"],["কোমরের ব্যথা","বসা, দাঁড়ানো বা ঝুঁকতে জড়তা ও অস্বস্তি।"],["নিতম্ব ও হাঁটুর অস্বস্তি","সিঁড়ি ওঠা, হাঁটা বা চেয়ার থেকে উঠতে সমস্যা।"],["গোড়ালি ও পায়ের অস্বস্তি","হাঁটা, ভারসাম্য বা সক্রিয়তায় ফিরতে অস্বস্তি।"]]

export default function Conditions({ lang = 'en' }) {
  const t = (en,bn) => lang === 'bn' ? bn : en
  return (
    <section className="apfc-conditions" id="conditions" aria-labelledby="conditions-title">
      <div className="conditions-heading">
        <div>
          <p className="conditions-label">{t("Conditions we treat","যেসব সমস্যা নিয়ে কাজ করি")}</p>
          <h2 id="conditions-title">{t("Where does it hurt?","কোথায় অস্বস্তি হচ্ছে?")}</h2>
        </div>
        <p>{t("Explore common movement concerns and ask APFC about care for your needs.","সাধারণ চলাচলের সমস্যা দেখুন এবং আপনার প্রয়োজন নিয়ে এপিএফসির সঙ্গে আলোচনা করুন।")}</p>
      </div>
      <div className="conditions-grid">
        {concerns.map(([name, description], index) => (
          <a className="condition-item" key={name} href="#contact" onClick={event => { event.preventDefault(); window.dispatchEvent(new CustomEvent('apfc:appointment', { detail: { service: 'Physiotherapy' } })) }}>
            <div><h3>{t(name,translations[index][0])}</h3><p>{t(description,translations[index][1])}</p></div>
            <Arrow />
          </a>
        ))}
      </div>
      <a className="conditions-map-link" href="#body-map">{t("Explore the interactive body map ","ইন্টারঅ্যাকটিভ বডি ম্যাপ দেখুন ")}<Arrow /></a>
    </section>
  )
}
