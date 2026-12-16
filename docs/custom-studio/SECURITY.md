# Security and performance guardrails

LAN QR images encode an access PIN. The UI now ties generated images to the exact current server-state snapshot, and drops them when that state changes; a late result cannot reappear after sharing stops. Existing backend authorization remains authoritative. Do not screenshot or share the QR, PIN, API key, personal voice files or private logs in this public repository.

No continuous animation or new polling was added in batches 07–10. Keep serving loopback-only unless the operator explicitly opts in. A private network is not a replacement for application authentication. Verify start/stop and changes in PIN, interface and port before release; test with synthetic files and private LAN only. This is a scoped client-side fix, not a security audit or performance benchmark.
