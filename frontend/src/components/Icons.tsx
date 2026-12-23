import type { ReactNode } from 'react'

/** Shared 16px line icons. Always decorative: the control around them carries the name. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function ArrowLeftIcon() {
  return (
    <Icon>
      <path d="M14 8H3M7.5 3 2.5 8l5 5" />
    </Icon>
  )
}

export function ArrowRightIcon() {
  return (
    <Icon>
      <path d="M2 8h11M8.5 3l5 5-5 5" />
    </Icon>
  )
}

export function PlusIcon() {
  return (
    <Icon>
      <path d="M8 2.5v11M2.5 8h11" />
    </Icon>
  )
}

export function SearchIcon() {
  return (
    <Icon>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 4 4" />
    </Icon>
  )
}

export function HistoryIcon() {
  return (
    <Icon>
      <path d="M2.6 6A5.75 5.75 0 1 1 2.3 9M2 2.5V6h3.5M8 5v3.4l2.3 1.4" />
    </Icon>
  )
}

export function PencilIcon() {
  return (
    <Icon>
      <path d="M2.5 13.5v-3l8-8 3 3-8 8zM8.75 4.25l3 3" />
    </Icon>
  )
}

export function TrashIcon() {
  return (
    <Icon>
      <path d="M2 4.25h12M6 4V2h4v2M3.75 4.5l.6 9.5h7.3l.6-9.5M6.6 7v4.5M9.4 7v4.5" />
    </Icon>
  )
}

export function CloseIcon() {
  return (
    <Icon>
      <path d="m3 3 10 10M13 3 3 13" />
    </Icon>
  )
}
