import React, { useState } from 'react'
import close from '../../assets/close.svg'

const PortfolioData = ({img, title, details}) => {

  const [modal, setModal] = useState(false);

  const toggleModal = () => setModal(!modal)
  return (
    <>
    <div className='relative rounded-xl overflow-hidden cursor-pointer group' onClick={toggleModal}>
      {/*banner img */}
      <img src={img} alt='' className='h-64 w-full object-cover group-hover:scale-105 transition duration-500'/>

      {/*hover overlay */}
      <div className='absolute inset-0 bg-green-500 bg-opacity-80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500'>
        <h3 className='text-white text-xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition'>{title}</h3>
      </div>

      {/*modal section */}
      {modal && (
        <div className='fixed inset-0 bg-black/70 z-999 grid place-items-center gap-4'>
          <div className='bg-[#111] max-w-xl w-full mx-4 p-6 md:p-8 rounded-3xl relative shadow-2xl text-white'>
            {/*close btn mg */}
            <img src={close} alt='' onClick={toggleModal} className='absolute -top-4 -right-4 w-9 h-9 cursor-pointer bg-white rounded-full p-2 shadow-lg'/>
            <h3 className='text-green-400 text-xl md:text-2xl font-bold text-center mb-6 tracking-wider'>{title}</h3>

            {/*details of project */}
            <ul className='grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6'>
            {details.map(({icon, title, desc}, index) => (
              <li key={index} className='flex items-start gap-3 text-gray-300'>
                <span className='text-xl'>{icon}</span>
                <div>
                  <p className='text-sm font-semibold text-white'>{title}</p>
                  <p className='text-xs'>{desc}</p>
                </div>
              </li>
            ))}
            </ul>

            {/*main modal image */}
            <img src={img} alt='' className='w-full h-48 sm:h-64 md:h-80 object-cover rounded-lg'/>
          </div>
        </div>
      )}
    </div>
    </>
  )
}

export default PortfolioData