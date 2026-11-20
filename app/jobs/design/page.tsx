/**
 * /jobs/design — the primitives page.
 *
 * Build-time only. It renders the real components so the owner can look at them,
 * it is excluded from the production export (M2-T6), and it carries noindex.
 */
import "../design/tokens.css";
import "../design/primitives.css";
import { Button, Card, Chip, HealthBadge, RetiredBadge, RoleBadge, StatusPill, Tag } from "@/components/jobs/design/Primitives";

export const dynamic = "force-static";
export const metadata = { robots: { index: false, follow: false }, title: "Jobs · primitives" };

const STATES = ["open", "closing", "awaited", "closed", "cancelled", "panel",
                "reported", "extended", "corrigendum", "postponed"] as const;

export default function PrimitivesPage() {
  if (process.env.NODE_ENV === "production" && process.env.APEXIA_INCLUDE_DESIGN !== "1") {
    return null;                      // excluded from the production export
  }
  return (
    <main style={{ padding: 24, maxWidth: 960, margin: "auto" }}>
      <h1>Jobs · primitives (M2a)</h1>
      <h2>Buttons</h2>
      <div className="row">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="icon" aria-label="Search">⌕</Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
      </div>
      <h2>Status pills</h2>
      <div className="row">{STATES.map((s) => <StatusPill key={s} state={s} />)}</div>
      <h2>Badges</h2>
      <div className="row">
        <RoleBadge>Appointing authority</RoleBadge>
        <RetiredBadge />
        <HealthBadge state="live" />
        <HealthBadge state="listed" />
      </div>
      <h2>Chips and tags</h2>
      <div className="row"><Chip href="#">All departments</Chip><Chip href="#" on>Open now</Chip><Tag>Group C</Tag></div>
      <h2>Card</h2>
      <Card interactive title="Notice Inviting Application — BCW &amp; TD Section, Purulia"
            meta="Office of the District Magistrate, Purulia · Memo No. 3158/BCW&amp;TDP/2026">
        <div className="row"><StatusPill state="closing" /><HealthBadge state="live" /></div>
      </Card>
      <h2>Bengali</h2>
      <p className="bn" lang="bn">পশ্চিমবঙ্গ সরকারের সমস্ত নিয়োগের বিজ্ঞপ্তি এক জায়গায়।</p>
    </main>
  );
}
