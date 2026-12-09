import { SUGGESTIONS } from '../../data/knowledge'

export default function SuggestionChips({ used, onPick }) {
  return (
    <div className="flex flex-wrap gap-1.5 px-0 md:gap-2.5 md:px-2">
      {SUGGESTIONS.map((s, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onPick(s, i)}
          className={`rounded-full border px-2.5 py-1.5 text-[10px] leading-[14px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-[13px] md:py-[9px] md:text-[13px] md:leading-normal ${
            used.includes(i) ? 'border-panel bg-panel' : 'border-line hover:bg-[#4e4e4e]'
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  )
}
