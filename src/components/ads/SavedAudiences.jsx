import { useState } from 'react';

const ITEMS = [
  {
    id: 1,
    title: 'Discount Akhir Tahun',
    date: '24 Des 2022',
    status: 'Active',
    icon: (
      <>
        <path d="M12 3l2.2 1.8 2.8-.1.8 2.7 2.3 1.6-1 2.7 1 2.7-2.3 1.6-.8 2.7-2.8-.1L12 20.4l-2.2-1.8-2.8.1-.8-2.7L3.900 14.4l1-2.700-1-2.7 2.3-1.6.8-2.7 2.8.1z" />
        <path d="m9.5 14.2 5-5M9.6 9.4h.01M14.4 14h.01" />
      </>
    ),
  },
  {
    id: 2,
    title: 'Campaign Promo 12.12',
    date: '24 Des 2022',
    status: 'Deactive',
    icon: (
      <>
        <path d="M3 4h2l2.4 11h10.2L20 7H9" />
        <path d="M9 19.5h.01M17 19.5h.01" />
      </>
    ),
  },
  {
    id: 3,
    title: 'Flash Sale Awal Tahun',
    date: '24 Des 2022',
    status: 'Draft',
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h8" />
      </>
    ),
  },
];

const STATUS_COLOR = {
  Active: 'text-[#31a24c]',
  Deactive: 'text-[#fa383e]',
  Draft: 'text-[#606770]',
};

export default function SavedAudiences() {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? ITEMS : ITEMS.slice(0, 3);

  return (
    <div className="mt-[18px] pb-[16px]">
      <div className="flex items-center justify-between">
        <h3 className="text-[13px] font-bold text-[#1c1e21]">Recent Campaign</h3>
        <button type="button" onClick={() => setShowAll(true)} className="cursor-pointer text-[12px] text-[#365899]">
          See All
        </button>
      </div>

      <ul className="mt-[12px] flex flex-col gap-[10px]">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={selected === item.id}
              onClick={() => setSelected(item.id)}
              className={`flex w-full cursor-pointer items-center gap-[12px] rounded-[12px] border px-[12px] py-[12px] text-left ${selected === item.id ? 'border-[#1877f2] bg-[#e7f3ff]' : 'border-[#dddfe2] bg-white hover:bg-[#f5f6f7]'}`}
            >
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#f0f2f5] text-[#1c1e21]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {item.icon}
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-bold text-[#1c1e21]">{item.title}</span>
                <span className="mt-[3px] block text-[11px] text-[#606770]">{item.date}</span>
              </span>
              <span className={`text-[12px] ${STATUS_COLOR[item.status]}`}>{item.status}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}