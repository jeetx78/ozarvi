import type { ComponentPropsWithoutRef } from "react";

type StaticLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {href: string};

/**
 * Public marketing pages are exported as complete HTML documents. Use normal
 * browser navigation, independent of Next.js client flight requests or prefetch.
 */
export default function StaticLink({href, ...props}: StaticLinkProps) {
  return <a href={href} {...props}/>;
}
