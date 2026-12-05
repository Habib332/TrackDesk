import type { ReactNode } from 'react'

interface Props {
  title: string
  isError?: boolean
  children?: ReactNode
}

// Used for loading, empty and error states.
function StateMessage({ title, isError = false, children }: Props) {
  return (
    <div className="state" role={isError ? 'alert' : 'status'}>
      <p className="state-title">{title}</p>
      {children}
    </div>
  )
}

export default StateMessage