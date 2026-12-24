import { useState } from 'react'

/** Opens the phone's share sheet, or copies the text where there isn't one. */
export function ShareButton({ title, text, hash }: { title: string; text: string; hash: string }) {
  const [note, setNote] = useState('')
  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}${hash}`
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n\n${url}`)
      setNote('Copied')
    } catch {
      setNote("Couldn't copy")
    }
    setTimeout(() => setNote(''), 2500)
  }
  return (
    <button type="button" className="button" onClick={share} aria-live="polite">
      {note || 'Share'}
    </button>
  )
}
