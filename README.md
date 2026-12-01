# Be Beautiful by Ishanio

Next.js website. Double-click **START BE BEAUTIFUL.bat** to open it on this computer.

| To change | Edit |
| --- | --- |
| Products, prices, sizes, text | `src/data/products.ts` |
| Phone, WhatsApp, email, hours, social links, free delivery amount, Mintpay | `src/data/site.ts` |
| Ingredient finder | `src/data/ingredients.ts` |
| Product photos | `public/photos` |
| Product pictures without background | `public/cut` |

After editing, run START BE BEAUTIFUL.bat again. It rebuilds by itself.

Orders, contact messages and newsletter sign-ups are saved in `data` (`orders.json`, `messages.json`, `newsletter.json`). Hosting without a disk needs a database instead: replace `src/lib/store.ts`.

Built with Next.js, React, TypeScript, Three.js (the 3D jar), GSAP ScrollTrigger and Lenis. Needs Node.js 20.9 or newer.
