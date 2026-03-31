import React from 'react'
import { assets } from '../assets/assets'
import { useTranslation } from 'react-i18next'

const About = () => {
  const { t } = useTranslation()
  return (
    <div> 
        <div className='text-center text-2xl pt-2 text-gray-500'>
          <p>{t('ABOUT_TITLE')} <span className='text-gray-700 font-medium'></span></p>
        </div>
      <div className='my-10 flex flex-column md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-column justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p className='mt-6'>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.
             </p>
          <p className='mt-6 mb-6'>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
          <b className='mt-6 text-gray-800'>{t('OUR_MISSION')}</b>
          <p className='mt-6'>Our mission at Prescripto is to provide seamless access to the best healthcare professionals. We aim to bridge the gap between patients and doctors, making it easier for you to receive the care you need, when you need it.</p>
        </div>
      </div>
       
      <div className='text-xl my-4'>
        <p>{t('WHY_CHOOSE_US')} <span className='text-gray-700 font-semibold'></span></p>
      </div>

<div className='flex flex-column md:flex-row mb-20'>
  <div className='border px-5 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 text-black transition-all duration-600 text-gray-600 cursor-pointer'>
    <b>{t('EFFICIENCY')}</b>
    <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
  </div>
  <div className='border px-5 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 text-black transition-all duration-600 text-gray-600 cursor-pointer'>
    <b>{t('CONVENIENCE')}</b>
    <p>Access to a network of trusted healthcare professionals in your area.</p>
  </div>
  <div className='border px-5 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 text-black transition-all duration-600 text-gray-600 cursor-pointer'>
    <b>{t('PERSONALIZATION')}</b>
    <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
  </div>
</div>

    </div>
  )
}

export default About