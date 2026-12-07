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

export default function Conditions() {
  return (
    <section className="apfc-conditions" id="conditions" aria-labelledby="conditions-title">
      <div className="conditions-heading">
        <div>
          <p className="conditions-label">Conditions we treat</p>
          <h2 id="conditions-title">Where does it hurt?</h2>
        </div>
        <p>Explore common movement concerns and ask APFC about care for your needs.</p>
      </div>
      <div className="conditions-grid">
        {concerns.map(([name, description]) => (
          <a className="condition-item" key={name} href={'mailto:apfc.gazipur@gmail.com?subject=' + encodeURIComponent('APFC enquiry — ' + name)}>
            <div><h3>{name}</h3><p>{description}</p></div>
            <Arrow />
          </a>
        ))}
      </div>
      <a className="conditions-map-link" href="#body-map">Explore the interactive body map <Arrow /></a>
    </section>
  )
}
