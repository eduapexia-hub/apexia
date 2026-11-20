/**
 * /jobs/design — layout.
 *
 * Next only allows a global stylesheet to be imported from a layout, not from a
 * page, so the two M2a stylesheets are imported here and the page stays a pure
 * component. The route is build-time only and noindex (see page.tsx).
 */
import "./tokens.css";
import "./primitives.css";
import type { ReactNode } from "react";

export default function DesignLayout({ children }: { children: ReactNode }) {
  return <div className="apexia-design">{children}</div>;
}
