import TeamAvatars from './TeamAvatars.jsx'
import { Close } from './Icons.jsx'

export default function WelcomeCard({ onClose, className = '' }) {
  return (
    <section className={`mt-1.5 rounded-[26px] bg-card px-3 pb-3 pt-3 text-center ${className}`}>
      <div className="relative flex h-[76px] items-start justify-between rounded-[22px] bg-panel px-4 pt-3.5 text-left">
        <TeamAvatars />
        <span className="absolute bottom-2 left-[18px] flex items-center gap-1.5 text-[10px]">
          <i className="h-2 w-2 rounded-full bg-online" /> Our team is online
        </span>
      </div>
      <h1 className="mb-1.5 mt-2.5 text-base font-medium tracking-tight">What can our team help you with?</h1>
      <p className="px-1 text-xs leading-[18px] text-muted">
        Get instant answers about our dishes, booking availability, directions, and everything else you need to know
      </p>
    </section>
  )
}
