# VGLOW Fitness - Quick Start Guide

## 🚀 Getting Started

### 1. Open the Website
Simply open `index.html` in your browser. The site is fully functional without any build steps or server required.

```bash
# macOS - Open in default browser
open index.html

# Or double-click the file in Finder
```

### 2. Preview All Pages
All 11 pages are ready to view:
- Homepage: `index.html`
- Pricing: `pricing.html`
- Trainers: `trainers.html`
- Classes: `classes.html`
- Facilities: `facilities.html`
- Results: `results.html`
- Blog: `blog.html`
- Videos: `videos.html`
- About: `about.html`
- Contact: `contact.html`
- Join: `join.html`

---

## 🎨 Customization Guide

### Change Brand Name
Replace "VGLOW" throughout:

```html
<!-- In header -->
<span class="logo__text">YOUR_GYM_NAME</span>

<!-- In all footer sections -->
<h3>YOUR_GYM_NAME</h3>
```

### Update Contact Information
1. **Phone Number**
   - Find: `+919876543210`
   - Replace with your actual number

2. **Email Address**
   - Find: `hello@vglow.fitness`
   - Replace with your email

3. **Location**
   - Find: `Bandra, Mumbai 400050`
   - Replace with your gym location

### Modify Pricing
Edit `pricing.html` and update:
```html
<h3>Plan Name</h3>
<div class="price">₹AMOUNT<span>/month</span></div>
<ul class="pricing-features">
    <li>✓ Feature 1</li>
    <li>✓ Feature 2</li>
</ul>
```

### Update Color Scheme
Edit `assets/css/style.css` in the `:root` section:

```css
:root {
  /* Change these colors */
  --color-bg-main: #FAFAFA;          /* Background */
  --color-text-primary: #111111;     /* Text */
  --color-accent-dark: #000000;      /* Buttons */
  --color-whatsapp: #25D366;         /* WhatsApp button */
  /* ... more colors ... */
}
```

### Update Fonts
Replace font links in `<head>`:
```html
<!-- Current fonts -->
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- Change to your preferred fonts from Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONTS&display=swap" rel="stylesheet">

<!-- Then update CSS variables -->
--font-heading: 'Outfit', sans-serif;  → 'YOUR_HEADING_FONT'
--font-body: 'DM Sans', sans-serif;    → 'YOUR_BODY_FONT'
```

---

## 🖼️ Add Images

### Hero Video (Homepage)
Replace the video source:
```html
<!-- In index.html -->
<video class="hero__video" autoplay muted playsinline loop>
    <source src="assets/videos/hero-loop.mp4" type="video/mp4">
    <img src="assets/images/hero-poster.jpg" alt="VGLOW Fitness Premium Gym">
</video>
```

Upload your video to `assets/videos/hero-loop.mp4`

### Profile Images
Update trainer images in `trainers.html`:
```html
<img src="assets/images/trainer-1.jpg" alt="Trainer Name">
<img src="assets/images/trainer-2.jpg" alt="Trainer Name">
```

### Facility Photos
Update facility images in `facilities.html`:
```html
<img src="assets/images/facility-cardio.jpg" alt="Cardio Zone">
<img src="assets/images/facility-strength.jpg" alt="Strength Training">
```

### Blog & Video Thumbnails
Update in respective pages:
```html
<img src="assets/images/blog-1.jpg" alt="Blog Title">
<img src="assets/images/video-1.jpg" alt="Video Title">
```

**Image Naming Convention:**
- Trainers: `trainer-1.jpg`, `trainer-2.jpg`, etc.
- Facilities: `facility-cardio.jpg`, `facility-strength.jpg`, etc.
- Blog: `blog-1.jpg`, `blog-2.jpg`, etc.
- Videos: `video-1.jpg`, `video-2.jpg`, etc.
- Transformations: `transformation-1.jpg`, etc.

---

## 📝 Update Content

### Homepage Testimonials
Edit testimonial cards in `index.html`:
```html
<div class="testimonial-card">
    <div class="rating">★★★★★</div>
    <p>"Your actual testimonial here..."</p>
    <p class="author">— Member Name, Age | Profession</p>
</div>
```

### Trainer Information
Update in `trainers.html`:
```html
<div class="trainer-card">
    <img src="assets/images/trainer-1.jpg" alt="Name">
    <h3>Full Name</h3>
    <p class="specialty">Their Specialty</p>
    <p class="bio">Their bio and experience...</p>
    <div class="certifications">CERT1 | CERT2 | CERT3</div>
</div>
```

### Blog Articles
Update in `blog.html`:
```html
<article class="blog-card">
    <img src="assets/images/blog-1.jpg" alt="Title">
    <div class="blog-meta">
        <span class="category">Category</span>
        <span class="date">Date, Year</span>
    </div>
    <h3>Article Title</h3>
    <p>Article excerpt here...</p>
</article>
```

---

## 🔗 Update Links

### WhatsApp Integration
Find and update the phone number in all WhatsApp links:

Current: `+919876543210`

Update in:
1. `index.html` - multiple locations
2. `assets/js/main.js` - `whatsappNumber` variable
3. All other pages with WhatsApp buttons

### Form Submissions
Currently, forms show alerts. To make them functional:

**Contact Form (contact.html):**
```html
<!-- Add form submission logic -->
<form class="contact-form" onsubmit="handleSubmit(event)" action="YOUR_FORM_ENDPOINT">
```

**Join Form (join.html):**
```html
<!-- Add form submission logic -->
<form class="join-form" onsubmit="handleJoinSubmit(event)" action="YOUR_FORM_ENDPOINT">
```

Use services like:
- Formspree (formspree.io)
- Netlify Forms
- Basin (usebasin.com)
- Custom backend API

---

## 📱 Mobile Testing

### Test Responsive Design
1. Open any page in Chrome DevTools (F12)
2. Click "Toggle device toolbar" (⌘+Shift+M on Mac)
3. Test different screen sizes:
   - iPhone 14 (390px)
   - iPad (768px)
   - Desktop (1440px)

### Test Touch Interactions
- Navigation menu (hamburger opens/closes)
- Sticky mobile CTA bar
- WhatsApp floating button
- Form inputs

### Test on Actual Devices
- iPhone with iOS Safari
- Android with Chrome
- iPad/Tablet

---

## 🔍 SEO Optimization

### Update Meta Tags
Edit meta information in every page's `<head>`:

```html
<title>Your Gym Name - Your Tagline | City</title>
<meta name="description" content="Brief description about your gym">
```

### Add Schema Markup
Add to `<head>` for better search results:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "VGLOW Fitness",
  "image": "url-to-logo",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bandra",
    "addressLocality": "Mumbai",
    "postalCode": "400050"
  },
  "telephone": "+919876543210",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "05:30",
    "closes": "23:00"
  }
}
</script>
```

### Analytics Setup
Add Google Analytics to `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🚀 Deployment Options

### Option 1: Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Connect your repository
4. Auto-deploys on every push
5. Free SSL certificate included

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. One-click deployment
4. Automatic optimizations

### Option 3: GitHub Pages
1. Push code to GitHub
2. Go to Settings → Pages
3. Select main branch as source
4. Your site is live at `username.github.io/repo-name`

### Option 4: Traditional Hosting
1. Compress all files
2. Upload via FTP to your hosting provider
3. Point domain to hosting provider's nameservers

---

## 🎯 Next Steps Checklist

- [ ] Replace all placeholder contact info with your details
- [ ] Add trainer information & photos
- [ ] Upload facility photos
- [ ] Add your transformation success stories
- [ ] Write blog articles
- [ ] Create video tutorials (or link to YouTube)
- [ ] Set up WhatsApp automation
- [ ] Connect forms to email/CRM
- [ ] Add Google Analytics tracking
- [ ] Configure domain name
- [ ] Deploy to hosting provider
- [ ] Test on mobile devices
- [ ] Submit sitemap to Google Search Console
- [ ] Enable SSL/HTTPS

---

## 🆘 Troubleshooting

### Images Not Showing
- Check file paths match exactly (case-sensitive)
- Ensure images are in `assets/images/` folder
- Use `.jpg` or `.png` format

### Styles Not Applying
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file paths in `<link>` tags
- Make sure `assets/css/` folder exists

### Navigation Not Working
- Verify page file names match links
- Check `.html` extensions in href attributes
- Test relative paths vs. absolute paths

### WhatsApp Not Opening
- Verify phone number format (include country code)
- Test WhatsApp link manually in browser
- Check WhatsApp is installed on testing device

### Form Not Submitting
- Check form action attribute points to valid endpoint
- Verify input names match backend expectations
- Test form in different browsers

---

## 📚 Resources

- **CSS Reference:** [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **JavaScript Guide:** [JavaScript.info](https://javascript.info)
- **Web Design Best Practices:** [Nielsen Norman Group](https://www.nngroup.com)
- **Google Fonts:** [fonts.google.com](https://fonts.google.com)
- **Icons:** [Feather Icons](https://feathericons.com) or [Lucide](https://lucide.dev)

---

## 💡 Tips

1. **Use browser DevTools** (F12) to debug and test
2. **Keep images optimized** (WebP format, < 100KB per image)
3. **Test on real devices** before launching
4. **Back up your work** frequently
5. **Use Git** to track changes (already set up!)
6. **Monitor analytics** after launch to understand user behavior
7. **A/B test CTAs** to optimize conversion rates
8. **Update content regularly** to maintain freshness
9. **Respond quickly** to inquiries via WhatsApp
10. **Celebrate member wins** on your social media

---

## Questions?

Refer to:
- `README.md` - Complete documentation
- `SITEMAP.md` - Page structure & navigation
- Implementation plan - Original vision & requirements
