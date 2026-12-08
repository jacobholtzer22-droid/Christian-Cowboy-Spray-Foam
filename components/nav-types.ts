export interface NavChild {
  href: string
  label: string
}

export interface NavEntry {
  href: string
  label: string
  /** Present for Services and Service Areas: the pages one level down. */
  children?: NavChild[]
  /** Label for the all-pages link at the foot of the dropdown. */
  allLabel?: string
}
