import { useEffect, useRef } from 'react';
import UserBubble from './UserBubble';
export default function ChatHistory({ history, onEdit, onOpenCards }) {
  const chatRef = useRef(null);

  // Zymm's answer is on top, so show it from its first line (scrolling stays inside this region).
  useEffect(() => {
    chatRef.current?.scrollTo?.({ top: 0, behavior: 'smooth' });
  }, [history]);

  // Keep the latest assistant response at the top of the orb view.
  const ordered = [...history].reverse();

  return (
    <div ref={chatRef} className="mx-auto -mt-3 min-h-0 w-full max-w-md md:max-w-2xl flex-1 overflow-y-auto px-6 pt-0 hide-scrollbar flex flex-col gap-3 md:-mt-4">
      <div className="flex flex-col gap-3">
      {ordered.map((msg, idx) => (
        <div 
          key={msg.id ?? idx}
          className={`flex max-w-full flex-col ${
            msg.sender === 'user'
              ? 'w-full items-end'
              : 'w-full items-center'
          }`}
        >
          {msg.sender === 'user' ? (
            <UserBubble
              variant="orb"
              text={msg.text}
              edited={msg.edited}
              onEdit={onEdit && msg.id ? (text) => onEdit(msg.id, text) : undefined}
            />
          ) : (
            <div className="w-full text-center font-[Inter,ui-sans-serif,system-ui,sans-serif] text-[20px] font-normal leading-snug text-white md:text-[24px] whitespace-pre-wrap [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">
              {msg.text}
              {msg.cards?.length > 0 && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => onOpenCards?.(msg)}
                    className="bg-green-grad rounded-full px-4 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                  >
                    View {msg.cards.length} job cards
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      </div>
    </div>
  );
}
