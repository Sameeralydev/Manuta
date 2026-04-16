import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import promoImage from '../../assets/add.png'

const STORAGE_KEY = 'manuta-promo-popup-closed'
const OPEN_DELAY = 2800

function PromoPopup() {
  const [isMounted, setIsMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const wasClosed = window.sessionStorage.getItem(STORAGE_KEY) === 'true'

    if (wasClosed) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setIsMounted(true)

      window.requestAnimationFrame(() => {
        setIsOpen(true)
      })
    }, OPEN_DELAY)

    return () => window.clearTimeout(timerId)
  }, [])

  useEffect(() => {
    if (!isMounted) {
      return undefined
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = isOpen ? 'hidden' : originalOverflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMounted, isOpen])

  const handleClose = () => {
    setIsOpen(false)

    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(STORAGE_KEY, 'true')
    }

    window.setTimeout(() => {
      setIsMounted(false)
    }, 220)
  }

  if (!isMounted) {
    return null
  }

  return (
    <div
      className={`fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-[1px] transition-opacity duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
      aria-hidden={!isOpen}
    >
      <div
        className={`relative w-full max-w-5xl transition duration-300 ${
          isOpen ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
        }`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Promotional offer"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close promotional popup"
          className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-brand-red bg-white text-ink-dark shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-red/20 sm:-right-3 sm:-top-3"
        >
          <X size={18} />
        </button>

        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <img
            src={promoImage}
            alt="Manuta promotional offer"
            className="block h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  )
}

export default PromoPopup
