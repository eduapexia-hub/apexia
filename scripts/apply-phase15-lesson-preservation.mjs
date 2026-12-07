#!/usr/bin/env node
// Retired after the editable reasoning lesson migration.
// Frozen production HTML, RSC sidecars and hashed assets remain under
// preserved-production/site as read-only comparison evidence. They must never
// be copied over the current Next.js static export.
throw new Error(
  "Retired: frozen lesson artifacts are archival only. The build now exports editable reasoning routes and validates all 88 preserved URLs with scripts/assert-editable-reasoning-export.mjs."
);
