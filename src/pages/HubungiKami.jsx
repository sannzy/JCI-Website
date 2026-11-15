import { contactSection } from '../data/ContactSection'
import ContactForm from '../components/ContactForm'
import ContactInfo from '../components/ContactInfo'

import '../styles/HubungiKami.css'

function HubungiKami() {
  return (
    <main className='contact-page'>
      <div className='contact-heading'>
        <h1>{contactSection.title}</h1>
        <p>{contactSection.subtitle}</p>
      </div>
      
      <div className='contact-card'>
        <ContactInfo />
        <ContactForm />
      </div>
    </main>
  )
}

export default HubungiKami
