import type { ReactNode } from "react";
import { Footer, Header } from "../Layout";
import { PillLink } from "../ui";
import { APPLY_HREF } from "../../lib/apply";
import { trackApplyClick, type Placement } from "../../lib/applyFunnel";

/**
 * Chrome for the homepage: the site's own header and footer, and the page's
 * single ask, the audit application.
 */

/** The primary ask on the homepage: the shared pill, pointed at the application. */
export function ApplyButton({
  children,
  placement,
  className,
}: {
  children: ReactNode;
  /** Which button this is, for the apply_click event. */
  placement: Placement;
  className?: string;
}) {
  return (
    <PillLink to={APPLY_HREF} className={className} onClick={() => trackApplyClick(placement)}>
      {children}
    </PillLink>
  );
}

export function HomeHeader() {
  return <Header tone="light" />;
}

export function HomeFooter() {
  return <Footer />;
}
