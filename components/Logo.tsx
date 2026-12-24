/** The long logo. The short one is only for places too small for it, such as the favicon. */
export default function Logo({ className }: { className?: string }) {
  // A plain img: the optimizer does not handle SVG, and there is nothing to optimize.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src='/images/logo-long.svg' alt='Web Witch' width={1799} height={544} className={className} />;
}
