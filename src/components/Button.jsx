import React from 'react'

const Button = (bgColor) => {
  return (
    <button type='button' style={{backgroundColor: bgColor}} className={' p-2 hover:drop-shadow-xl text-white  rounded-[10px]'}>
        Download
    </button>
  )
}

export default Button
