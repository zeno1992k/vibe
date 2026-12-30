import Image from 'next/image'

export function BrandLogo({
  className,
  priority = false,
  size = 24,
}: {
  className?: string
  priority?: boolean
  size?: number
}) {
  const classes = ['brand-logo', className].filter(Boolean).join(' ')

  return (
    <span aria-hidden="true" className={classes} style={{ height: size, width: size }}>
      <Image
        alt=""
        className="brand-logo-light"
        height={size}
        priority={priority}
        src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/zenoLogo.svg'}
        width={size}
      />
      <Image
        alt=""
        className="brand-logo-dark"
        height={size}
        priority={priority}
        src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/zenoLogo-dark.svg'}
        width={size}
      />
    </span>
  )
}
