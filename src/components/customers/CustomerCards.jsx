import { Link } from "react-router-dom";
import Avatar, { AvatarStack } from "./Avatar";

export default function CustomerCards({ rows }) {
  return (
    <ul className="min-h-0 flex-1 divide-y divide-white/10 overflow-y-auto md:hidden">
      {rows.map((r) => {
        const body = (
          <div className="space-y-2 p-3">
            <div className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2 text-sm text-neutral-100">
                <Avatar seed={r.account} square />
                <span className="truncate">{r.account}</span>
              </span>
              <span className="tabular-nums text-neutral-200">${r.amount}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <Avatar seed={r.lead} />{r.lead}
              </span>
              <AvatarStack count={r.team} offset={r.id} />
            </div>
            <p>{r.date}</p>
          </div>
        );

        return (
          <li key={r.id}>
            {r.account === "Vertex Financial Services"
              ? <Link to="/customer-detail">{body}</Link>
              : body}
          </li>
        );
      })}
    </ul>
  );
}