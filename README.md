# École+ Québec (v2)

PWA éducative (Québec, fr-CA) — mini-leçons illustrées + exercices illimités (IA), intégrations Zoho One, Supabase (Postgres/Auth/Storage).
Cette v2 inclut : `/api/health` (check env), prise en charge **ZOHO_REGION** (.com/.eu/.in), `.gitignore` mis à jour.

## Démarrage rapide
```bash
pnpm i
cp .env.example .env.local
pnpm dev
```

## Déploiement (Vercel) — Option A (recommandé)
1. Vercel → Project → Settings → **Environment Variables**
2. Ajoutez en Plaintext (Dev + Preview + Prod) :
   - OPENAI_API_KEY, OPENAI_MODEL (optionnel)
   - SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (optionnel seed)
   - ZOHO_REGION (com|eu|in), ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN
   - ZEPTO_API_KEY
   - NEXT_PUBLIC_* (branding)
3. Redeploy.
4. Vérifiez `GET /api/health` → `ok: true`.

## Notes
- Images = légendes/diagrammes (pas de visages réalistes).
- Modules transversaux actifs : univers_social, science_techno, citoyennete.