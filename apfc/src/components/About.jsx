import './About.css'

export default function About() {
  return (
    <section id="about" className="apfc-about" aria-labelledby="about-title">
      <h2 id="about-title">About <br />APFC<span>.</span></h2>
      <div className="apfc-about-story">
        <h3>Care for the way <em>you move.</em></h3>
        <p>Advanced Physiotherapy and Fitness Care brings physiotherapy, rehabilitation and fitness together in Joydebpur, Gazipur.</p>
        <p>A flight of stairs, a walk to the market, a return to sport. The activities that matter to you are a starting point for a conversation about your care.</p>
        <a href="#services">Explore our services <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  )
}
