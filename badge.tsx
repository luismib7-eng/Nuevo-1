import React from 'react'
export const Badge: React.FC<React.HTMLAttributes<HTMLSpanElement>> = ({ className='', ...props }) => (
  <span className={['inline-block rounded-full px-3 py-1 text-xs font-medium bg-[color:var(--brand-light)] text-white', className].join(' ')} {...props} />
)
