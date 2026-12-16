# Generation and export

Completed output with a persistent audio path continues to use the authenticated backend WAV/MP3 export. When synthesis returns only an in-memory WAV, the existing local-file save helper is now available from the same export control, without pretending an MP3 endpoint exists. No extra backend call or upload. Verify generated WAV playback, save/cancel on desktop and browser, WAV fallback and persistent WAV/MP3 with a real model; unit tests exercise the output wiring only.
