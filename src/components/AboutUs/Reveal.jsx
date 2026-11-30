import useInViewOnce from "./useInViewOnce";

// Wrap anything: it stays hidden (keeping its space) until it scrolls into view,
// then shows instantly. No transition, sharp pop-in.
export default function Reveal({ as: Tag = "div", className = "", threshold = 0.2, children, ...rest }) {
  const [ref, seen] = useInViewOnce(threshold);
  return (
    <Tag ref={ref} className={`${seen ? "visible" : "invisible"} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}