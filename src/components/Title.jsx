import React from 'react'

function Title({title,text,subTitle}) {
  return (
    <div className='text-center py-6 text-3xl'>
      <div className="inline-flex gap-2 items-center mb-3">
        <h2 className="text-gray-500">
          {title} <span className="text-gray-700 font-medium">{text}</span> 
        </h2>
        <p className="w-8 sm:w-12 h-[1px] sm:h-[2px] bg-gray-700"></p>
      </div>
      <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>{subTitle}</p>
    </div>
  );
}

export default Title