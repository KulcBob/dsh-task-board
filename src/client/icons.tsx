/** Small local stroke icons so the bundle needs no UI-primitives import. */
import type { SVGProps } from 'react'

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number
}

function base({ size = 16, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
    ...props,
  }
}

export function BoardIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="4" width="5" height="16" rx="1.5" />
      <rect x="9.5" y="4" width="5" height="16" rx="1.5" />
      <rect x="16" y="4" width="5" height="16" rx="1.5" />
      <path d="M4.5 8h2M11 11h2M17.5 7h2" strokeWidth="2.4" />
    </svg>
  )
}

export function RoadmapIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M8.5 8v12M14.5 8v12M3 8h18M3 13h18" opacity="0.7" />
      <path d="M4.6 10.4h2.5M9.8 15.3h3.4M15.7 11.2h3.5" strokeWidth="2.6" />
    </svg>
  )
}

export function ChevronIcon({ direction = 'down', ...props }: IconProps & { direction?: 'down' | 'right' | 'left' | 'up' }) {
  const rotate = direction === 'right' ? 0 : direction === 'down' ? 90 : direction === 'left' ? 180 : 270
  return (
    <svg {...base(props)}>
      <path d="M9 5l7 7-7 7" transform={`rotate(${rotate} 12 12)`} />
    </svg>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  )
}

export function FilterIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5h16l-6.2 7.4v5.2l-3.6 1.8v-7L4 5z" />
    </svg>
  )
}

export function RefreshIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 7v5h-5" />
      <path d="M18.5 15.5A7.5 7.5 0 1 1 19.4 9" />
    </svg>
  )
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14.5 6l-6 6 6 6M8.5 12H20" />
    </svg>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9.5 6l6 6-6 6M15.5 12H4" />
    </svg>
  )
}

export function DoubleLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12.5 6l-6 6 6 6M19 6l-6 6 6 6" />
    </svg>
  )
}

export function DoubleRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 6l6 6-6 6M11.5 6l6 6-6 6" />
    </svg>
  )
}

export function ExpandAllIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 9l6 6 6-6M6 4l6 6 6-6" />
    </svg>
  )
}

export function CollapseAllIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 15l6-6 6 6M6 20l6-6 6 6" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17" />
    </svg>
  )
}

export function SparkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </svg>
  )
}

export function MessageIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7.2L8 20.5v-4H4.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z" />
      <path d="M8 10h8M8 13h5.5" />
    </svg>
  )
}

export function PauseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 5v14M15 5v14" strokeWidth="2.4" />
    </svg>
  )
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 5.5l10 6.5-10 6.5v-13z" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5l3.2 1.9" />
    </svg>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
