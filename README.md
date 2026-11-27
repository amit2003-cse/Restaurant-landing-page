<p align="center">
  <img src="public/images/logo.png" alt="Marwari Logo" width="120" height="120" style="border-radius: 50%;" />
</p>

<h1 align="center">🍽️ Marwari</h1>

<p align="center">
  <strong>A high-converting, SEO-optimized landing page for an authentic Indian restaurant</strong>
</p>

<p align="center">
  <a href="#-features"><img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
  <a href="#-features"><img src="https://img.shields.io/badge/SEO-Optimized-green?style=for-the-badge&logo=google" alt="SEO" /></a>
  <a href="#-features"><img src="https://img.shields.io/badge/Google_Ads-Compliant-blue?style=for-the-badge&logo=google-ads" alt="Google Ads" /></a>
  <a href="#-features"><img src="https://img.shields.io/badge/WhatsApp-CTA-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
</p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-deployment">Deploy</a>
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎯 **Google Ads Optimized** | Landing page follows Google Ads quality guidelines — clear CTAs, fast load, mobile-friendly, no intrusive popups |
| 🔍 **Full SEO Suite** | Meta tags, Open Graph, Twitter Cards, JSON-LD structured data (Restaurant schema), dynamic sitemap, robots.txt |
| 💬 **WhatsApp Integration** | Every CTA button triggers WhatsApp with pre-filled message. Floating WhatsApp FAB with pulse animation |
| 🌙 **Dark Minimalistic UI** | Premium dark brown theme with gold accents, smooth scroll animations, and elegant typography |
| 📱 **Fully Responsive** | Mobile-first design tested at 375px, 768px, 1024px, and 1440px breakpoints |
| ⚡ **Blazing Fast** | Zero external dependencies, CSS-only animations, optimized images via `next/image`, self-hosted fonts |
| 🔒 **Privacy Policy** | Google Ads compliant privacy policy page included |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/amit2003-cse/Restaurant-landing-page.git

# Navigate to project
cd Restaurant-landing-page

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td align="center"><strong>Framework</strong></td>
    <td>Next.js 16 (App Router)</td>
  </tr>
  <tr>
    <td align="center"><strong>Language</strong></td>
    <td>JavaScript (ES6+)</td>
  </tr>
  <tr>
    <td align="center"><strong>Styling</strong></td>
    <td>Vanilla CSS with CSS Custom Properties</td>
  </tr>
  <tr>
    <td align="center"><strong>Fonts</strong></td>
    <td>Inter + Playfair Display (via next/font)</td>
  </tr>
  <tr>
    <td align="center"><strong>Animations</strong></td>
    <td>CSS Keyframes + IntersectionObserver</td>
  </tr>
  <tr>
    <td align="center"><strong>Deployment</strong></td>
    <td>Vercel</td>
  </tr>
</table>

---

## 📁 Project Structure

```
ads/
├── .env.example               # Environment variables template (NEXT_PUBLIC_GTM_ID)
├── app/
│   ├── layout.js              # Root layout — GTM script/noscript, SEO meta, JSON-LD
│   ├── page.js                # Main landing page (all sections)
│   ├── globals.css            # Design system & all styles
│   ├── sitemap.js             # Dynamic XML sitemap
│   └── privacy-policy/
│       └── page.js            # Privacy policy (Google Ads compliant)
├── components/
│   ├── Hero.js                # Hero banner with offer and WhatsApp CTAs
│   ├── About.js               # About restaurant section
│   ├── WhyChoose.js           # Feature cards grid (4 cards)
│   ├── PopularDishes.js       # Popular menu items
│   ├── Reviews.js             # Customer reviews with star ratings
│   ├── DiscountCTA.js         # 10% discount call-to-action
│   ├── OpeningHours.js        # Business hours display
│   ├── Contact.js             # Contact via WhatsApp
│   ├── Footer.js              # Footer with privacy policy and WhatsApp links
│   ├── WhatsAppButton.js      # Floating WhatsApp FAB (bottom-right)
│   ├── WhatsAppLink.js        # Reusable WhatsApp CTA with GTM tracking
│   └── GTMClientTracker.js    # Client-side App Router pageview & link delegation
├── lib/
│   ├── config.js              # Central site configuration & GTM container ID
│   └── gtm.js                 # Safe DataLayer pushing and event deduplication
└── public/
    ├── images/logo.png        # Restaurant logo
    └── robots.txt             # Search engine crawl rules
```

---

## 🎨 Design System

### Color Palette

| Swatch | Token | Hex | Usage |
|--------|-------|-----|-------|
| 🟤 | `--bg-primary` | `#1a0f0a` | Page background |
| 🟫 | `--bg-section-alt` | `#231510` | Alternate sections |
| 🟫 | `--bg-card` | `#2a1a12` | Feature cards |
| 🟡 | `--accent-gold` | `#d4a96a` | Headings, CTAs, accents |
| 🟢 | `--accent-green` | `#25D366` | WhatsApp buttons |
| ⬜ | `--text-primary` | `#ffffff` | Headings |
| 🔘 | `--text-secondary` | `#c4b5a5` | Body text |

### Typography

- **Headings:** Playfair Display (700, 900) — elegant serif
- **Body:** Inter (400, 600) — clean sans-serif

---

## 📦 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/amit2003-cse/Restaurant-landing-page)

Or deploy manually:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Post-Deployment Checklist

- [ ] Update `sitemap.js` base URL with your actual domain
- [ ] Update `robots.txt` sitemap URL
- [ ] Update Open Graph image URL in `layout.js`
- [ ] Test all WhatsApp links on mobile & desktop
- [ ] Run [Google PageSpeed Insights](https://pagespeed.web.google.com/)
- [ ] Submit sitemap to [Google Search Console](https://search.google.com/search-console)

---

## 📊 SEO Checklist

- [x] Semantic HTML5 (`<main>`, `<section>`, `<footer>`)
- [x] Single `<h1>` per page with proper heading hierarchy
- [x] Meta title & description optimized for target keywords
- [x] Open Graph & Twitter Card meta tags
- [x] JSON-LD structured data (Restaurant schema)
- [x] Dynamic XML sitemap (`/sitemap.xml`)
- [x] `robots.txt` with crawl directives
- [x] Self-hosted fonts (zero CLS)
- [x] Responsive images via `next/image`
- [x] Mobile-friendly responsive design
- [x] Privacy policy page
- [x] Accessible (`aria-label`, semantic elements)

---

## 📈 Google Tag Manager & Google Ads Conversion Tracking

This project features a fully integrated, production-ready Google Tag Manager (GTM) data layer setup (`GTM-W98DQGJ9`), ready for Google Ads Conversion Tracking.

### ⚙️ Architecture & Safety
- **Container Placement:** GTM script in document `<head>` and `<noscript>` iframe immediately after `<body>` opens.
- **Configurable:** GTM ID is controlled via `NEXT_PUBLIC_GTM_ID` environment variable (defaults to `GTM-W98DQGJ9`).
- **Resilient DataLayer:** Safe `pushToDataLayer` utility prevents runtime crashes even if ad-blockers block or alter GTM scripts.
- **Deduplication:** An automatic 600ms deduplication window ensures each user click is tracked **exactly once** without accidental duplicates from rapid clicks.
- **App Router Compatible:** Virtual pageviews (`page_view`) fire on client-side route transitions without de-opting static site generation.

---

### 🏷️ Implemented DataLayer Events & Schema

| Event Name | Trigger Condition | Parameters |
|------------|-------------------|------------|
| `whatsapp_click` | Any WhatsApp CTA button/link click | `button_location`, `button_text`, `phone_number`, `page_url`, `timestamp`, `conversion_type` |
| `offer_click` | Clicks on the 10% Extra Discount CTA | `offer_name`, `discount_percent`, `button_location`, `button_text`, `page_url`, `timestamp`, `promotion_type` |
| `phone_click` | Clicks on telephone (`tel:`) links | `phone_number`, `button_location`, `button_text`, `page_url`, `timestamp`, `conversion_type` |
| `page_view` | Virtual page view on client navigation | `page_path`, `page_title`, `page_url`, `timestamp` |

#### Button Location Values (`button_location`):
- `hero` (Hero banner buttons)
- `cta_section` (10% Discount CTA banner)
- `contact` (Contact section button)
- `footer` (Footer WhatsApp link)
- `floating_button` (Floating WhatsApp FAB)
- `privacy_policy` (Privacy policy contact link)

---

### 📋 Manual Steps: GTM & Google Ads Setup

> [!NOTE]
> Conversion tracking is implemented in the codebase via the data layer. To start collecting conversion data in Google Ads, complete these manual steps in your Google Tag Manager and Google Ads dashboards.

#### Step 1: Create Data Layer Variables in GTM (`GTM-W98DQGJ9`)
In your GTM Container > **Variables** > **User-Defined Variables** > **New**:
1. Name: `dlv - button_location` | Type: **Data Layer Variable** | Variable Name: `button_location`
2. Name: `dlv - button_text` | Type: **Data Layer Variable** | Variable Name: `button_text`
3. Name: `dlv - phone_number` | Type: **Data Layer Variable** | Variable Name: `phone_number`
4. Name: `dlv - offer_name` | Type: **Data Layer Variable** | Variable Name: `offer_name`
5. Name: `dlv - discount_percent` | Type: **Data Layer Variable** | Variable Name: `discount_percent`

#### Step 2: Create Custom Event Triggers in GTM
In your GTM Container > **Triggers** > **New**:
1. **WhatsApp Click Trigger:**
   - Name: `Custom Event - WhatsApp Click`
   - Trigger Type: **Custom Event**
   - Event name: `whatsapp_click`
   - This trigger fires on: **All Custom Events**
2. **Offer Click Trigger:**
   - Name: `Custom Event - Offer Click`
   - Trigger Type: **Custom Event**
   - Event name: `offer_click`
   - This trigger fires on: **All Custom Events**
3. **Phone Click Trigger:**
   - Name: `Custom Event - Phone Click`
   - Trigger Type: **Custom Event**
   - Event name: `phone_click`
   - This trigger fires on: **All Custom Events**

#### Step 3: Create Conversion Linker Tag
If not already created in your GTM container:
1. In GTM > **Tags** > **New**
2. Tag Type: **Conversion Linker**
3. Firing Trigger: **All Pages** (Initialization or All Pages)

#### Step 4: Create Google Ads Conversion Tracking Tag
1. In GTM > **Tags** > **New**
2. Tag Type: **Google Ads Conversion Tracking**
3. Enter your **Conversion ID** and **Conversion Label** from your Google Ads account:
   - In Google Ads: *Goals* > *Conversions* > *Summary* > Click your WhatsApp lead conversion action > *Tag setup* > *Use Google Tag Manager*.
4. Firing Trigger: Select `Custom Event - WhatsApp Click`.
5. *(Optional)* For tracking offer clicks separately, create a second Google Ads Conversion Tracking tag with the label for the Offer action and attach the `Custom Event - Offer Click` trigger.

#### Step 5: Test in Tag Assistant (Preview Mode)
1. Click **Preview** in GTM to open Google Tag Assistant.
2. Enter your landing page URL (e.g. `http://localhost:3000` or your Vercel URL).
3. Click the Hero WhatsApp button, the 10% Extra Discount button, the floating WhatsApp FAB, and the footer link.
4. Verify in the Tag Assistant summary pane that:
   - `whatsapp_click` fires and the Google Ads Conversion Tag triggers successfully.
   - `offer_click` fires on the discount button.
5. Once verified, click **Submit** / **Publish** in GTM to make the tags live.

---

## 🤝 Google Ads Compliance

This landing page is built following [Google Ads landing page experience guidelines](https://support.google.com/google-ads/answer/6227382):

| Requirement | Status |
|-------------|--------|
| Clear business identity | ✅ |
| Relevant content matching ad keywords | ✅ |
| Above-the-fold CTA | ✅ |
| Mobile-friendly | ✅ |
| Fast page load | ✅ |
| Easy navigation | ✅ |
| No misleading content | ✅ |
| No intrusive popups | ✅ |
| Privacy policy | ✅ |
| Trust signals (reviews, hours, contact) | ✅ |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ for <strong>Marwari</strong>
</p>
