import { Link } from 'react-router-dom'
import './About.css'
import aboutImage from '../../assets/AP11.jpg'
import detailImage from '../../assets/scroll2.jpg'

const About = () => (
  <main className="aboutPage">
    <section className="aboutHero">
      <div><p className="aboutEyebrow">Our point of view</p><h1>Dessert should feel like a pause.</h1><p>Truffella began with a simple belief: the best sweet moments are made with good ingredients, open doors and enough time to savor them.</p></div>
      <img src={aboutImage} alt="Handcrafted dessert from Truffella" />
    </section>
    <section className="aboutStory"><div className="aboutStoryImage"><img src={detailImage} alt="Pastry details in the Truffella kitchen" /></div><div><p className="aboutEyebrow">Small batch, big feeling</p><h2>Made by hand. Remembered by heart.</h2><p>Our kitchen brings together classic pastry technique and a playful Indian sense of celebration. We work in small batches, source thoughtfully and finish every box as if it is going to someone we love.</p><div className="aboutStats"><div><strong>2018</strong><span>First batch</span></div><div><strong>24h</strong><span>Freshly made</span></div><div><strong>100%</strong><span>Hand finished</span></div></div></div></section>
    <section className="aboutValues"><p className="aboutEyebrow">The Truffella way</p><h2>Three things we never compromise on.</h2><div className="valueGrid"><article><i className="ri-leaf-line" aria-hidden="true"></i><h3>Thoughtful ingredients</h3><p>Premium chocolate, real fruit and flavors that have room to shine.</p></article><article><i className="ri-hand-heart-line" aria-hidden="true"></i><h3>Human hands</h3><p>Every swirl, crumb and ribbon is finished with attention.</p></article><article><i className="ri-sparkling-2-line" aria-hidden="true"></i><h3>Little wonder</h3><p>We make desserts that turn ordinary evenings into stories.</p></article></div><Link to="/contact" className="aboutButton">Come say hello <i className="ri-arrow-right-line" aria-hidden="true"></i></Link></section>
  </main>
)

export default About
