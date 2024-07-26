import { type ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface Props {
  children: ReactNode
  className?: string
}

export default function GridContainer ({ children, className }: Props) {
  const defaultClass = 'container custom-m-w grid sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-12 '
  const combinedClasses = twMerge(defaultClass, className)

  return (
    <div className={combinedClasses}>
      {children}
    </div>
  )
}
