# Aro the Barber

A premium, mobile-first barber website for **Aro the Barber** in North Hollywood, California.

## Included

- React + TypeScript + Vite
- Responsive editorial layout with mobile booking bar
- Lightweight CSS 3D tilt, orbit details, reveal transitions and animated marquee
- Services and pricing sourced from Aro's Booksy listing
- Direct call, Instagram and directions links
- GitHub Actions workflow for GitHub Pages deployment

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

## Build

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to \`main\` (or run the workflow manually from **Actions**).

The workflow builds the site and publishes the \`dist\` directory. The Vite production base path is configured for \`https://b-1-o.github.io/fades.by.aro/\`.

## Business details used

- **Name:** Aro the Barber
- **Phone:** (747) 216-9444
- **Address:** OLDCUT, 12911 Sherman Way, North Hollywood, CA 91605
- **Instagram:** [@fades.by.aro](https://www.instagram.com/fades.by.aro/)
- **Booking:** [OLDCUT on Booksy](https://booksy.com/en-us/1305594_oldcut_barber-shop_134655_los-angeles)
- **Experience:** 25 years (provided profile information)
- **Services listed for Aro on Booksy:** Haircut — $40; Haircut and beard trim — $60.

The large hero photograph is editorial imagery, not a photo of Aro or a claimed portfolio result. The portfolio section links visitors to Aro's Instagram so the actual client work stays attributed to the original profile. Replace the editorial hero image with an approved photo from Aro when one is supplied.


## React Bits-inspired effects

This project uses small, locally-owned React components inspired by interaction patterns in the [React Bits library](https://reactbits.dev/get-started/index):

- **SplitText-style hero reveal** — character-by-character entrance with blur, depth and stagger.
- **Tilted Card-style hero visual** — pointer-driven 3D tilt and a soft moving glare; disabled for touch and reduced-motion users.
- **Spotlight Card-style service rows** — a restrained cursor-following light on the service list.
- **Soft Aurora-inspired hero ambience** — a slow, low-contrast red light field behind the composition.

The implementations live in src/components. They are original project code rather than runtime imports from the React Bits registry, so the site adds no animation package or WebGL dependency. See the [React Bits component library](https://reactbits.dev/get-started/index) for the original inspiration and other available effects.


## 3D direction and palette

The visual system uses near-black, deep olive, smoked oak and restrained brass/gold.

The hero now contains a real WebGL 3D scene built from Three.js geometry with React Three Fiber:
- Custom stainless-steel barber scissors with brass pivot and olive handles.
- A custom olive enamel clipper with metallic teeth and gold accents.
- A smoked-oak display base with grain details.
- Cursor-driven scene rotation and an open/close action for the scissors.
- A lightweight animated scissor divider between content sections.

React Three Fiber 9 is used with React 19. The 3D scene uses procedural geometry rather than a remote model download.
