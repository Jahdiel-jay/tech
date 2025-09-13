import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServicesCard from './ServicesCard'
import { motion } from "motion/react";

const Services = () => {

    const servicesData = [
        {
            title: 'Innovation',
            description: 'We Turn bold ideas into powerful digital tech solutions that connect, engages and......',
            icon: assets.ads_icon
        },
        {
            title: 'Web Developments',
            description: 'We Turn bold ideas into powerful digital tech solutions that connect, engages and......',
            icon: assets.content_icon
        },
        {
            title: 'Content Marketing',
            description: 'We help you create marketing strategy and plans that drives great result in.....',
            icon: assets.marketing_icon
        },
        {
            title: 'Advertising',
            description: 'We help build a strong social media presence and engage with your audience to fuster......',
            icon: assets.social_icon
        },
    ]
  return (

    <motion.div
    initial = 'hidden'
    whileInView = 'visible'
    viewport={{once: true}}
    transition={{ staggerChildren: 0.2}}
    
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden' />
        <Title title='How can we Help?' desc='From strategy to execution, We craft digital Solutions that move your Business forward to another Step.' />

        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((service, index)=> (
                <ServicesCard key={index} service={service} index={index} />
            ))}
        </div>
    </motion.div>
  )

}

export default Services