import { Scissors, Store, Target, Wallet } from 'lucide-react'

export function AppIcon({ name, className = 'h-6 w-6' }) {
  switch (name) {
    case 'target':
      return <Target className={className} strokeWidth={2} aria-hidden="true" />
    case 'wallet':
      return <Wallet className={className} strokeWidth={2} aria-hidden="true" />
    case 'store':
      return <Store className={className} strokeWidth={2} aria-hidden="true" />
    case 'scissors':
      return <Scissors className={className} strokeWidth={2} aria-hidden="true" />
    default:
      return <Target className={className} strokeWidth={2} aria-hidden="true" />
  }
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.01 6.495 2.01 12.02c0 1.766.462 3.49 1.339 5.01L2 22l5.107-1.339a9.975 9.975 0 0 0 4.924 1.298h.004c5.524 0 10.02-4.496 10.02-10.02C22.055 6.495 17.555 2 12.031 2zm5.826 14.156c-.245.691-1.434 1.32-1.979 1.404-.503.077-1.158.11-1.87-.117-.434-.138-.99-.322-1.7-.629-2.99-1.292-4.943-4.303-5.093-4.502-.15-.199-1.217-1.621-1.217-3.091 0-1.471.77-2.194 1.044-2.493.274-.299.597-.374.796-.374.199 0 .398.002.572.01.184.009.43-.07.673.514.249.598.847 2.069.921 2.219.075.15.125.324.025.523-.1.199-.15.324-.299.498-.149.175-.314.39-.448.524-.15.149-.306.311-.131.61.174.299.776 1.281 1.666 2.075 1.145 1.021 2.11 1.337 2.409 1.487.299.149.473.124.647-.075.174-.199.747-.872.946-1.171.199-.299.398-.249.672-.15.274.1 1.743.822 2.042.971.299.15.498.224.573.349.075.124.075.722-.17 1.413z" />
    </svg>
  )
}

export function TikTokIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

export function YouTubeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}
