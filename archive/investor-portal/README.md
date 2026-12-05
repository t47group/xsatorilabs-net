# Archived: investor portal + CRM (December 2026)

Not in use. Kept so it can be revived if investor volume justifies it.

- `investors/materials/` and `investors/admin/` on this branch: investor portal and admin CRM pages
- `001_investor_platform.sql`, `002_my_ventures.sql`, `003_bot_rejected.sql`: Supabase schema (RLS, RPCs, audit log)
- `functions/get-document/`: Supabase Edge Function that streams gated documents
- `tests/`: backend (`e2e.py`) and browser (`ui_e2e.py`, `ui_captcha.py`) tests
- `email-templates/`: branded Supabase sign-in emails

Infrastructure it used: Supabase project "Xsatori Labs Investors" (ref uskllwpcwgnmkpozkwxw,
org "Xsatori Influencer Network"), Cloudflare Turnstile widget "Xsatori Labs Investors".
No secrets are stored in this branch.
