import React from 'react'
export const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input {...props} className={['h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--brand)]', props.className||''].join(' ')} />
)
