# blog-tina

Blog modern creat cu **Next.js 14** + **TinaCMS**, deployat pe **Vercel**.

## Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [TinaCMS](https://tina.io/) — CMS visual cu Git-backed content
- [Vercel](https://vercel.com/) — Hosting & deployment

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
Deschide [http://localhost:3000/admin](http://localhost:3000/admin) pentru editorul TinaCMS.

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
