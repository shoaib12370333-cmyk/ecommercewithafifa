# Ecommerce with Afifa

Online store management service ki website, admin panel ke saath. (Next.js)

## Apne computer par chalana

Pehli baar:

```powershell
npm install
```

```powershell
npm run setup
```

Phir har baar:

```powershell
npm run dev
```

- Website: http://localhost:3000
- Admin panel: http://localhost:3000/admin
- Admin password: `.env.local` file mein `ADMIN_PASSWORD` ke aage. Wahan se badal bhi sakte hain (kam az kam 8 characters), phir website dobara start karein.

## Admin panel se kya badal sakte hain

| Section | Kaam |
|---|---|
| Theme Color | Color code likhein, poori website ka rang badal jata hai |
| Website Settings | Naam, home page text, About, email, WhatsApp, social links |
| Services | Services add / edit / delete, qeemat |
| Pricing | Packages |
| Reviews | Client reviews (khali ho to website par section nahi dikhta) |
| Numbers | Jaise "3+ saal tajurba" |
| Results | Kaam ki misalein, screenshot link ke saath |
| FAQs | Sawal jawab |
| Blog | Articles |
| Messages | Contact form se aaye messages |

## Data kahan save hota hai

Aapke computer ya normal server par `data/` folder mein. Is folder ka backup rakhein. Ye git mein nahi jata, kyunke is mein visitors ke messages hote hain.

## Online karna (Vercel)

1. Code GitHub par daalein, phir Vercel mein "Add New Project" se us repo ko import karein.
2. Vercel project mein **Storage** se **Upstash Redis** database connect karein. Is se `KV_REST_API_URL` aur `KV_REST_API_TOKEN` khud set ho jate hain. Is ke baghair admin panel se save nahi hoga.
3. **Settings → Environment Variables** mein `ADMIN_PASSWORD` aur `SESSION_SECRET` daalein (apna naya, mazboot password).
4. Apna domain ho to `SITE_URL` mein poora address likhein.
5. Dobara deploy karein.

Aapke computer par `data/` mein ki hui changes online site par khud nahi jatin. Online admin panel mein dobara likhni hongi.
