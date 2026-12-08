import { BadgeCheck, Check, Snowflake, Users } from 'lucide-react'
import { cars, siteConfig } from '../data/siteConfig'
import { SectionTitle } from '../components/UI'
import crystaImage from '../assets/Innova crysta.jpg'
import innovaImage from '../assets/Innova.avif'
import etiosImage from '../assets/etios.jpg'
import dzireImage from '../assets/dzire.jpg'

const carImages = [crystaImage, innovaImage, etiosImage, dzireImage]

export function Fleet() {
  return <section className="section fleet-section" id="cars"><div className="container"><SectionTitle eyebrow={siteConfig.copy.fleetEyebrow} title={siteConfig.copy.fleetTitle} text={siteConfig.copy.fleetDescription}/>
    <div className="fleet-grid">{cars.map((car, index) => <article className="fleet-card" key={car.name}>
      <div className="fleet-image-wrap"><img className="fleet-image" src={carImages[index]} alt={car.name} loading="lazy" /></div>
      <div className="fleet-content"><div className="fleet-title-row"><div><span className="fleet-number">CAR 0{index + 1}</span><h3>{car.name}</h3></div><BadgeCheck size={20} aria-label="Driver included"/></div>
        <div className="fleet-specs"><span><Users size={15}/>{car.passengers} passengers</span><span>{car.luggage}</span><span><Snowflake size={15}/>AC: {car.ac === '[CONFIRM WITH OWNER]' ? 'confirm availability' : car.ac}</span><span><Check size={15}/>Driver included</span></div>
        <p className="best-for"><strong>Best for</strong>{car.bestFor}</p>
      </div>
    </article>)}</div>
  </div></section>
}
