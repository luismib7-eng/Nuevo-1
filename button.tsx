import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'solid'|'outline'|'ghost' }
export const Button: React.FC<Props> = ({ className='', variant='solid', ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2'
  const styles = {
    solid: 'bg-[color:var(--brand)] text-white hover:bg-[color:var(--brand-dark)] focus:ring-[color:var(--brand)]',
    outline: 'border border-[color:var(--brand)] text-[color:var(--brand)] hover:bg-[color:var(--accent)] focus:ring-[color:var(--brand)]',
    ghost: 'text-[color:var(--brand)] hover:bg-[color:var(--accent)]',
  }[variant]
  return <button className={[base, styles, className].join(' ')} {...props} />
}
