import Check from '../assets/icons/check.png'

function SuccessPopup({ title = 'BERHASIL!', message = 'Data berhasil diproses.', buttonText = 'Kembali', onClose }) {
  return (
    <div className='success-overlay' onClick={onClose}>
      <div className='success-popup' role='dialog' aria-modal='true' aria-labelledby='success-title' onClick={(event) => event.stopPropagation()}>
        <img src={Check} />

        <h2 id='success-title'>{title}</h2>
        <p>{message}</p>
        <button type='button' className='success-back-button' onClick={onClose}>{buttonText}</button>
      </div>
    </div>
  )
}

export default SuccessPopup
