import React from 'react'

const Title = ({title, subtitle, align, font}) => {
  return (
    <div className={`flex flex-col gap-4 ${align === 'left' ? 'items-start' : align === 'right' ? 'items-end' : 'items-center'}`} >
      <h1 className={`text-4xl md:text-[40px] ${font || 'font-playfair'}`}> {title} </h1>

      <p className={`text-lg ${align || 'text-center'}`}> {subtitle} </p>
    </div>
  )
}

export default Title

