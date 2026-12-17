"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Next.js does nothing when you click a link to the page you are already on.
// In that case this scrolls to the top of the page, or to the #section.
// prefetch: the whole page is loaded in the background, so a click shows it at once.
export default function SmartLink({ href, onClick, prefetch = true, ...props }) {
  const path = usePathname();

  const handleClick = (event) => {
    onClick?.(event);
    // Leave "open in new tab" clicks to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const [page, section] = href.split("#");
    if (page !== path) return;

    event.preventDefault();
    if (window.location.pathname + window.location.hash !== href) window.history.pushState(null, "", href);
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  };

  return <Link href={href} prefetch={prefetch} onClick={handleClick} {...props} />;
}
