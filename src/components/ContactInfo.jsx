import { contactSection } from '../data/ContactSection'

function ContactInfo() {
  return (
    <section className='contact-info'>
      <div className='contact-content'>
        <h2>{contactSection.infoTitle}</h2>

        <p className='contact-description'>{contactSection.infoDescription}</p>

        <div className='contact-details'>
          {contactSection.contacts.map((contact) => (
            <div className='contact-detail' key={contact.type}>
              <img src={contact.icon} className='contact-icon' alt=""/>
              <span className='contact-detail-text'>{contact.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className='contact-decoration contact-decoration-left' />
      <div className='contact-decoration contact-decoration-right' />
      <div className='contact-decoration contact-decoration-center' />
    </section>
  )
}

export default ContactInfo
