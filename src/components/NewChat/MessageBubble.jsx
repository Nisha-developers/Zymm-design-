export default function MessageBubble({ message }) {
  const mine = message.from === 'me'
  return (
    <div className={`flex max-w-[70%] animate-rise flex-col md:max-w-[68%] ${mine ? 'self-end' : 'self-start'}`}>
      <div
        className={`whitespace-pre-line text-sm leading-5 md:text-base md:leading-snug ${
          mine
            ? 'rounded-[16px_6px_6px_16px] bg-user px-3 py-2.5 text-neutral-100 md:px-[17px] md:pb-2.5 md:pt-3'
            : 'rounded-[6px_16px_16px_16px] bg-white px-3 py-2 text-neutral-900 md:px-[17px] md:py-[13px]'
        }`}
      >
        {message.text}
        {mine && <div className="mt-1 text-[10px] text-muted md:mt-1.5 md:text-xs">{message.time}</div>}
      </div>
    </div>
  )
}
