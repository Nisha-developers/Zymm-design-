import { FileText, PanelRight, Ellipsis, X, Link, MessageCircle, Mail, CirclePlus, Paperclip,
  MessageSquare, File, Activity, SquareCheck, Settings, Building2, Globe, MapPin, Calendar,
  User, Briefcase, Users, CreditCard, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Dot, Stack, Item } from "./ui";

const fields = [
  [Building2, "Legal Name", "Vertex Financial Services, Inc"],
  [Mail, "Email", "lee@vertexfin.com"],
  [Globe, "Website", "vertexfin.com"],
  [MapPin, "Location", "San Francisco, California, United States of America"],
  [Calendar, "Founded", "April 2012"],
  [User, "Founders", "James Karen Lee"],
  [Briefcase, "LinkedIn", "Vertex Financial"],
  [Users, "Employees", "200-500"],
];
const tabs = [["Details", Paperclip], ["Messages", MessageSquare], ["Files", File],
  ["Activities", Activity], ["Tasks", SquareCheck], ["Settings", Settings]];
const cards = [
  ["Response Rate", "92%", "Very Good", true, "Response rate indicates the percentage of recipients who respond to emails or surveys."],
  ["Email Exchange Rate", "1,198", "High", false, "Email exchange rate reflects the percentage of emails that result in meaningful interactions."],
  ["Net Promoter Score", "75", "High", false, "Net Promoter Score gauges customer loyalty by asking how likely they are to recommend you."],
  ["Customer Retention Rate", "85%", "Excellent", true, "Customer retention rate measures the percentage of customers who remain with the company."],
];

export default function Panel() {
  const navigate = useNavigate();
  return (
    <section className="w-[615px] shrink-0">
      <div className="flex h-12 items-center gap-4 border-b border-[#222] px-4">
        <p>Customers / <span className="ml-1 text-neutral-100">Vertex Financial Services</span></p>
        <Item icon={FileText} className="ml-auto">Contract</Item>
        <PanelRight className="size-4" />
        <Ellipsis className="size-4" />
        <button onClick={() => navigate("/")} aria-label="Close"><X className="size-4" /></button>
      </div>

      <div className="h-[122px] px-5 pt-6">
        <div className="flex items-center gap-4">
          <Dot seed="Vertex Financial Services" square className="size-[58px] !rounded-xl" />
          <div>
            <h2 className="text-lg text-neutral-100">Vertex Financial Services</h2>
            <Item icon={Link}>vertexfin.com</Item>
          </div>
          <div className="ml-auto"><Stack n={5} /></div>
        </div>
      </div>
      <div className="flex h-12 items-start gap-6 px-5 pt-1">
        <Item icon={MessageCircle}>Message</Item>
        <Item icon={Mail}>Email</Item>
        <Item icon={CirclePlus}>Add Note</Item>
      </div>

      <div className="flex h-[50px] items-center justify-between border-y border-[#222] px-3">
        {tabs.map(([label, Icon], i) => (
          <Item key={label} icon={Icon} className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-[#222] text-white" : ""}`}>{label}</Item>
        ))}
      </div>

      <div className="h-[368px] px-4 pt-4">
        {fields.map(([Icon, label, value]) => (
          <div key={label} className="flex h-[42px] items-center">
            <Item icon={Icon} className="w-32">{label}</Item>
            {label === "Founders" && <Dot seed="James" className="mr-2 size-4" />}
            <span className="text-neutral-200">{value}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#222] px-3">
        <div className="flex h-16 items-center gap-5">
          <h3 className="mr-auto text-neutral-100">Overview</h3>
          <Item icon={CreditCard}>Change Card</Item>
          <Item icon={RefreshCw}>Refresh</Item>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {cards.map(([title, value, badge, good, note]) => (
            <article key={title} className="h-[150px] overflow-hidden rounded-lg border border-[#222] bg-[#111]">
              <h4 className="border-b border-[#222] px-3 py-2.5 text-neutral-200">{title}</h4>
              <div className="px-3 py-2.5">
                <p className="flex items-center gap-3">
                  <span className={`text-xl ${good ? "text-green-400" : "text-white"}`}>{value}</span>
                  <span className={`rounded px-1.5 text-[10px] ${good ? "bg-green-950 text-green-400" : "bg-[#222]"}`}>{badge}</span>
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-[18px] text-neutral-500">{note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}