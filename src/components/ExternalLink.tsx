/** Link that opens https URLs in a new tab safely; mailto/tel open normally. */
export function ExternalLink({ href, className, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const isWeb = href.startsWith("https://");
  return (
    <a href={href} className={className} {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
