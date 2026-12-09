import { useState } from 'react'
import { ArrowUp } from './Icons.jsx'

export default function Composer({ onSend, disabled }) {
  const [value, setValue] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!value.trim() || disabled) return
    onSend(value)
    setValue('')
  }
  return (
    <form onSubmit={submit} autoComplete="off" className="flex items-center gap-2 rounded-t-[28px] bg-top px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-2.5 md:gap-2.5 md:rounded-none md:border-t md:border-white/5 md:bg-phone md:px-6 md:pb-6 md:pt-3">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask us anything"
        aria-label="Message"
        className="h-10 min-w-0 flex-1 rounded-full bg-phone px-3 text-xs text-neutral-100 outline-none placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-white/40 md:h-[50px] md:bg-top md:px-[18px] md:text-[15px]"
      />
      <button
        type="submit"
        disabled={disabled}
        aria-label="Send message"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-white text-neutral-900 transition active:scale-90 disabled:opacity-60 md:h-12 md:w-12 md:rounded-[10px]"
      >
        <ArrowUp className="h-5 w-5 md:h-[26px] md:w-[26px]" />
      </button>
    </form>
  )
}
