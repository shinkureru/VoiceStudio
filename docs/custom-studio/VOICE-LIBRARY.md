# Saved voice library

The existing saved-voice workspace now searches name, description, reference transcript, language and personality locally. Multiple search terms must all match; Unicode compatibility normalization supports full-width input. Existing clone/design filters remain; Clear resets both. The full library shows language metadata and always-visible preview/edit/delete controls rather than requiring mouse hover. The existing confirmation dialog remains mandatory for deletion.

No data migration, model change, cloud upload or new persistence. Validate with synthetic profiles only: clone/design filtering, full-width input, multiple terms, empty results, Clear, keyboard selection, touch actions and cancellation of deletion. Real previews still require a running backend.
