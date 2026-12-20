import React from 'react'

const Button = ({ text, className = '', type = 'button', ...props }) => {
  return (
    <button
      type={type}
      className={`cursor-pointer transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 ${className}`}
      {...props}
    >
      {text}
    </button>
  )
}

export default Button
