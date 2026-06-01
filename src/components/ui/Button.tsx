import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  children: ReactNode
}

const styles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-[#60371b] text-white hover:bg-[#4d2c16] focus-visible:ring-[#dcb375]',
  secondary: 'bg-[#dcb375] text-[#60371b] hover:bg-[#caa15e] focus-visible:ring-[#60371b]',
  outline: 'border border-[#60371b] bg-white text-[#60371b] hover:bg-[#f7f0dc] focus-visible:ring-[#60371b]',
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
