import React from 'react'
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => (
  <div className={['soft-card', className].join(' ')} {...props} />
)
export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => (
  <div className={['px-6 pt-6', className].join(' ')} {...props} />
)
export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className='', ...props }) => (
  <h3 className={['text-lg font-semibold', className].join(' ')} {...props} />
)
export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => (
  <div className={['px-6', className].join(' ')} {...props} />
)
export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => (
  <div className={['px-6 pb-6 flex items-center gap-3', className].join(' ')} {...props} />
)
