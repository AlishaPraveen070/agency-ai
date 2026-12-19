import React, { useState } from 'react'

function ServiceCard({service, index}) {

    const [position, setPosition] = useState({x:0,y:0})
    const [visible, setVisible] = useState(false)

  return (

    <div className='relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10' onMouseEnter={()=>setVisible(true)} onMouseLeave={()=>setVisible(false)} onMouseMove={(e) => { const rect = e.currentTarget.getBoundingClientRect(); setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top }) }}>


        <div className={`pointer-events-none blur-xl w-full h-full absolute z-0 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`} style={{background: `radial-gradient(200px circle at ${position.x}px ${position.y}px, #6366f1, transparent)`}} />

            <div className='flex items-center gap-10 p-8 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative m-[1px]'>

                <div className='bg-gray-100 dark:bg-gray-700 rounded-full'>

                    <img src={service.icon} alt="" className='max-w-24 bg-white dark:bg-gray-900 rounded-full m-2'/>
                </div>
                <div className='flex-1'>
                    <h3 className='font-bold'>{service.title}</h3>
                    <p className='text-sm mt-2'>{service.description}</p>
                    
                </div>

            </div>
        </div>
      
    
  )
}

export default ServiceCard
