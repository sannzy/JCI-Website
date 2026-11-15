import { useState } from 'react'
import { contactSection, contactSuccessPopup } from '../data/ContactSection'
import SuccessPopup from '../components/SuccessPopup.jsx'

function ContactForm() {
    const { form } = contactSection;
    const [formData, setFormData] = useState({name:'', email:'', phone:'', message:'', agreement:false});
    
    const [status, setStatus] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    function handleChange(event) {
        const { name, value, checked, type } = event.target;
        setFormData((previous) => ({...previous, [name]:type === 'checkbox' ? checked : value}))
        setStatus('');
    }

    function handleSubmit(event) {
        event.preventDefault();

        if(!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            setStatus('Wajib isi nama, email, dan pesan untuk mengirimkan pesan Anda.')
            return;
        }

        if(!formData.agreement) {
            setStatus('Harap setujui pengelolaan data terlebih dahulu.')
            return;
        }

        setStatus('');
        setShowSuccess(true);
    }

    function handleClosePopup() {
        setShowSuccess(false);
        setFormData({name:'', email:'', phone:'', message:'', agreement:false});
    }

    return (
        <>
        <form className='contact-form' onSubmit={handleSubmit}>
            <div className='contact-field'>
                <label htmlFor='contact-name'>{form.nameLabel}</label>
                <input id='contact-name' name='name' type='text' placeholder={form.namePlaceHolder} 
                value={formData.name} onChange={handleChange} required />
            </div>

            <div className='contact-field'>
                <label htmlFor='contact-email'>{form.emailLabel}</label>
                <input id='contact-email' name='email' type='email' placeholder={form.emailPlaceHolder} 
                value={formData.email} onChange={handleChange} required />
            </div>

            <div className='contact-field'>
                <label htmlFor='contact-phone'>{form.phoneLabel}</label>
                <input id='contact-phone' name='phone' type='tel' placeholder={form.phonePlaceHolder} 
                value={formData.phone} onChange={handleChange} required />
            </div>

            <div className='contact-field'>
                <label htmlFor='contact-message'>{form.messageLabel}</label>
                <textarea id='contact-message' name='message' placeholder={form.messagePlaceHolder} 
                value={formData.message} onChange={handleChange} required />
            </div>

            <label className='contact-agreement'>
                <input type='checkbox' name='agreement' checked={formData.agreement} onChange={handleChange} />
                <span>{form.agreement}</span>
            </label>

            <button className='contact-submit'>{form.button}</button>

            {status && (<p className='contact-status' role='alert'>{status}</p>)}
        </form>

        {showSuccess && (<SuccessPopup{...contactSuccessPopup} onClose={handleClosePopup} />)}
        </>
    )
}

export default ContactForm
