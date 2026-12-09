import MessageBubble from './MessageBubble.jsx'
import TypingIndicator from './TypingIndicator.jsx'
import SuggestionChips from './SuggestionChips.jsx'

export default function MessageList({ messages, typing, used, onPick }) {
  return (
    <div className="flex flex-col gap-3 px-3 md:gap-4 md:px-2" aria-live="polite">
      {messages[0] && <MessageBubble key={messages[0].id} message={messages[0]} />}
      <SuggestionChips used={used} onPick={onPick} />
      {messages.slice(1).map((m) => <MessageBubble key={m.id} message={m} />)}
      {typing && <TypingIndicator />}
    </div>
  )
}
