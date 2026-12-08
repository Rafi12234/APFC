import './About.css'

export default function About({ lang = 'en' }) {
  const t = (en,bn) => lang === 'bn' ? bn : en
  return (
    <section id="about" className="apfc-about" aria-labelledby="about-title">
      <h2 id="about-title">{t('About','পরিচিতি')} <br />APFC<span>.</span></h2>
      <div className="apfc-about-story">
        <h3>{t("Care for the way ","আপনার চলাচলের জন্য ")}<em>{t("you move.","সেবা।")}</em></h3>
        <p>{t("Advanced Physiotherapy and Fitness Care brings physiotherapy, rehabilitation and fitness together in Joydebpur, Gazipur.","অ্যাডভান্সড ফিজিওথেরাপি ও ফিটনেস কেয়ার জয়দেবপুর, গাজীপুরে ফিজিওথেরাপি, পুনর্বাসন ও ফিটনেসকে একত্রিত করে।")}</p>
        <p>{t("A flight of stairs, a walk to the market, a return to sport. The activities that matter to you are a starting point for a conversation about your care.","সিঁড়ি ওঠা, বাজারে হাঁটা, খেলাধুলায় ফেরা—আপনার গুরুত্বপূর্ণ কাজগুলো সেবা নিয়ে আলোচনার সূচনা।")}</p>
        <div className="about-history"><strong>{t("Our story · Sample history","আমাদের গল্প · নমুনা ইতিহাস")}</strong><p>{t("Founded in 2018 (sample year), APFC began with a vision of bringing movement-focused care closer to families in Gazipur.","২০১৮ সালে প্রতিষ্ঠিত (নমুনা সাল), গাজীপুরের পরিবারগুলোর কাছে চলাচলভিত্তিক সেবা পৌঁছে দেওয়ার লক্ষ্য নিয়ে এপিএফসির যাত্রা।")}</p></div>
        <div className="about-principles"><div><h4>{t("Our mission","আমাদের লক্ষ্য")}</h4><p>{t("Make compassionate, individualized movement care accessible.","সহানুভূতিশীল ও ব্যক্তিকেন্দ্রিক চলাচল সেবা সহজলভ্য করা।")}</p></div><div><h4>{t("Our vision","আমাদের দৃষ্টিভঙ্গি")}</h4><p>{t("Build a community that feels confident about staying active.","সক্রিয় জীবনযাপনে আত্মবিশ্বাসী একটি সমাজ গড়া।")}</p></div></div>
        <small>{t("Demo content · Clinic history and mission require approval.","নমুনা তথ্য · ক্লিনিকের ইতিহাস ও লক্ষ্য অনুমোদন সাপেক্ষ।")}</small><br />
        <a href="#services">{t("Explore our services ","আমাদের সেবাসমূহ দেখুন ")}<span aria-hidden="true">↓</span></a>
      </div>
    </section>
  )
}
