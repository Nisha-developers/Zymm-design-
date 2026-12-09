import { formatTime } from '../utils/time'

export default function DateStamp({ date }) {
  return <div className="mb-3 mt-4 text-center text-[11px] font-medium md:mb-5 md:mt-0 md:text-[12.5px]">Today, {formatTime(date)}</div>
}
