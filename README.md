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

Agar `UPSTASH_REDIS_REST_URL` aur `UPSTASH_REDIS_REST_TOKEN` set hon to Upstash database mein, warna `data/` folder mein. `data/` git mein nahi jata, kyunke is mein visitors ke messages hote hain.

## Online karna (Render)

**1. Free database (Upstash)**

[console.upstash.com](https://console.upstash.com) par account bana kar **Redis** database banayein (Free plan). Database ke page par **REST** wale hisse se ye do cheezein copy karein: `UPSTASH_REDIS_REST_URL` aur `UPSTASH_REDIS_REST_TOKEN`.

**2. Website (Render)**

1. [dashboard.render.com](https://dashboard.render.com) par GitHub se sign in karein.
2. **New → Blueprint** dabayein aur `ecommercewithafifa` repo chunein.
3. Render teen values poochega: `ADMIN_PASSWORD` (apna mazboot password, 12+ characters), aur Upstash wali do values.
4. **Deploy Blueprint** (ya **Apply**) dabayein.

Is ke baad GitHub par har push se website khud update hogi.

**Free plan ki baatein**

- 15 minute tak koi na aaye to site so jati hai. Agla visitor taqreeban 1 minute intezar karta hai. Paid plan mein ye nahi hota.
- Database ke baghair admin panel ki changes restart par mit jati hain, is liye step 1 zaroori hai.

Aapke computer par `data/` mein ki hui changes online site par khud nahi jatin. Online admin panel mein dobara likhni hongi.
