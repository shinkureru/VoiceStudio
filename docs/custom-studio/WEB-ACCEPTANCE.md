# Web API acceptance

The desktop shell and web renderer reuse the existing API client and auth boundary. Do not add a second API origin, bypass the session/PIN, or expose a public port.

Home now distinguishes a failed data request from a genuinely empty project library. Retry repeats only failed queries; existing workspace navigation remains usable. This does not prove an AI model is loaded or a synthesis job succeeds.

| Test | Expected |
| --- | --- |
| Backend available, no projects | Creation cards without a read-error banner |
| Profile or history request fails | Localized error with Retry; creation routes remain accessible |
| Retry succeeds | Error disappears, returned data renders |
| Backend authentication required | Existing authentication boundary remains authoritative |
| Network sharing | Authorized same-network browser loads the matching bundled UI |
| Generate / preview / export | Real model returns playable audio, not fixture audio |

For a real backend, follow docs/sharing.md. Record the host platform, build SHA, browser, selected model, HTTP failures (without credentials or personal text), and whether audio actually plays. The frontend unit test exercises a simulated profile request failure only; live API acceptance remains manual.
