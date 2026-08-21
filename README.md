# blog-tina

Blog modern creat cu **Next.js 14** + **TinaCMS**, deployat pe **Vercel**.

## Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [TinaCMS](https://tina.io/) — CMS visual cu Git-backed content
- [Vercel](https://vercel.com/) — Hosting & deployment

## Versiunea TinaCMS

Proiectul folosește `tinacms 3.11.0`. TinaCMS 3 necesită Node.js 22 sau mai nou pentru dependențele native. După instalarea/schimbarea versiunii Node, reinstalează dependențele curat:

```powershell
Remove-Item -Recurse -Force node_modules
npm ci
npm run dev
```

`@tinacms/cli` și `@tinacms/datalayer` nu au aceeași versiune numerică `3.11.0` în registry; ele rămân pe liniile lor compatibile publicate.

---

## Setup local

1.  Clonează repository-ul
2.  Instalează dependențele: `npm install`
3.  Creează un fișier `.env.local` în rădăcina proiectului cu următoarele variabile (le iei de pe TinaCloud):

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) pentru site.  
Dashboard-ul Tina este disponibil la [http://localhost:3000/admin](http://localhost:3000/admin) și este protejat cu autentificare HTTP Basic.

În `.env.local` setează credențialele admin:

```bash
ADMIN_USER=admin
ADMIN_PASSWORD=alege-o-parola-puternica
```

Pe un site public folosește HTTPS și setează aceleași variabile și în Environment Variables pe Vercel.

## Drafturi și preview

Colecția **Pagini** conține versiunea publicată. Colecția **Drafturi** folosește aceleași blocuri editabile și este separată în `content/drafts/pages`, astfel încât modificările nu schimbă pagina publică.

Câmpul **Publicat** este o bifă disponibilă în ambele colecții. În **Drafturi**, când salvezi documentul cu bifa activă, valorile sunt copiate automat în `content/pages/{slug}.mdx` și pagina devine publică. Preview-ul folosește direct valoarea din **Slug**. Pentru modificarea unei pagini existente fără să schimbi versiunea publică, editează o copie în **Drafturi**.

În **Drafturi**, acțiunea Tina **View on site** deschide pagina de preview printr-un URL absolut. Preview-ul este protejat de aceeași autentificare HTTP Basic ca dashboard-ul admin, astfel încât drafturile nu sunt publice, iar URL-ul nu conține token.

Pentru integrații externe, endpoint-ul de token rămâne disponibil și autentificat cu userul și parola de admin:

```text
/api/preview-token?slug=home
```

Răspunsul conține un URL de forma `/preview/home?token=...`, valabil o oră. Preview-ul nu este accesibil fără token. Când draftul este aprobat, conținutul lui trebuie copiat/transferat în colecția **Pagini** și setat ca `published`.

Dacă vrei un URL stabil, setează `PREVIEW_STATIC_TOKEN=true`. În acest mod, valoarea `PREVIEW_SECRET` este folosită direct ca token, de exemplu `/preview/test_page?token=preview2026!`. Tokenul nu expiră și trebuie schimbat dacă URL-ul devine public.

## Setări editabile și formular Mailgun

În dashboard apar colecțiile **Setări site**, **Pagini** și **Formulare**. Header-ul, meniul, front page-ul și footer-ul sunt citite din `content/settings/site.json`, iar paginile publice sunt create în colecția **Pagini** și accesate la slug-ul configurat.

Pentru trimiterea formularului de contact, configurează în `.env.local`:

```bash
MAILGUN_API_KEY=<API key Mailgun>
```

Domain-ul, URL-ul API, destinatarul și câmpurile formularului se editează din colecția **Formulare**. În producție, păstrează cheia Mailgun doar în variabilele de mediu ale platformei de hosting.

---

## Deploy pe Vercel

### 1. Push pe GitHub

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/ejumpandreis-ctrl/blog-tina.git
git push -u origin main
```

### 2. Creează proiect pe Tina Cloud

1. Du-te la [app.tina.io](https://app.tina.io) și creează un cont
2. Creează un **New Project** și conectează repo-ul de GitHub
3. Din **Overview** copiază:
   - `Client ID` → `NEXT_PUBLIC_TINA_CLIENT_ID`
   - generează un `Token` → `TINA_TOKEN`

### 3. Configurează Vercel

1. Du-te la [vercel.com](https://vercel.com) → **Import Project** → selectează `blog-tina`
2. La **Environment Variables** adaugă:
   ```
   NEXT_PUBLIC_TINA_CLIENT_ID = <clientId de la Tina Cloud>
   TINA_TOKEN = <tokenul generat>
   ```
3. **Deploy!** ✅

---

## Structura proiectului

```
blog-tina/
├── app/
│   ├── layout.tsx          # Layout global
│   ├── page.tsx            # Homepage cu lista articole
│   ├── globals.css         # Stiluri globale
│   ├── blog/
│   │   └── [slug]/
│   │       └── page.tsx    # Pagina articol individual
│   └── api/
│       └── tina/
│           └── [...routes]/
│               └── route.ts # TinaCMS API routes
├── content/
│   └── posts/              # Articolele tale (fișiere .mdx)
├── tina/
│   └── config.ts           # Schema TinaCMS (colecții, câmpuri)
└── public/
    └── uploads/            # Imagini uploadate prin CMS
```

---

## Adăugare articole noi

**Din browser (recomandat):**
- Local: `/admin` → Tina editor vizual
- Pe Vercel: `https://domeniu.vercel.app/admin`

**Din cod:**
- Creează un fișier `.mdx` în `content/posts/`
- Respectă frontmatter-ul: `title`, `date`, `excerpt`, `category`

---

## Personalizare schemă

Editează `tina/config.ts` pentru a adăuga câmpuri noi sau colecții.

```typescript
// Exemplu: adaugă câmpul "author"
{
  type: "string",
  name: "author",
  label: "Autor",
}
```

Fiecare modificare în `tina/config.ts` se reflectă automat în editorul vizual.
