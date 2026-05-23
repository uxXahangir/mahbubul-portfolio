# Deployment Guide

## Pre-deployment Checklist

- [x] Build passes successfully
- [x] TypeScript type checking passes
- [x] All SEO files generated (sitemap.xml, robots.txt)
- [x] llms.txt files in place
- [x] JSON-LD structured data implemented
- [x] Contact information correct
- [x] No placeholder content remaining

## Vercel Deployment (Recommended)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial portfolio website"

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/mahbubul-portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Click "Deploy"

### Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to Project Settings > Domains
2. Add your domain: `mahbubulalamjahangir.com`
3. Follow DNS configuration instructions
4. Wait for SSL certificate provisioning

## Alternative Hosting Options

### Netlify

1. Build the site: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect GitHub repository for auto-deploy

### Cloudflare Pages

1. Connect GitHub repository
2. Build command: `npm run build`
3. Output directory: `dist`

### AWS S3 + CloudFront

1. Build the site: `npm run build`
2. Upload `dist` folder to S3 bucket
3. Configure CloudFront distribution
4. Set up custom domain and SSL

## Post-deployment Checklist

### Immediate (Within 1 Hour)

- [ ] Verify site loads correctly
- [ ] Test all navigation links
- [ ] Test contact forms
- [ ] Check mobile responsiveness
- [ ] Verify SEO metadata (use [metatags.io](https://metatags.io))
- [ ] Test sitemap.xml and robots.txt
- [ ] Check llms.txt is accessible

### Within 24 Hours

- [ ] Submit sitemap to Google Search Console
- [ ] Test social sharing (Facebook, LinkedIn, Twitter)
- [ ] Verify JSON-LD structured data ([Google Rich Results Test](https://search.google.com/test/rich-results))
- [ ] Check page speed ([PageSpeed Insights](https://pagespeed.web.dev))
- [ ] Test accessibility ([WAVE](https://wave.webaim.org))

### Within 1 Week

- [ ] Set up Google Analytics
- [ ] Monitor search indexing
- [ ] Check for broken links
- [ ] Review Core Web Vitals

## Environment Variables (Optional)

Create `.env.local` for local development:

```
# Google Search Console
NEXT_PUBLIC_GSC_VERIFICATION=your_verification_code

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## Troubleshooting

### Build Fails

1. Check Node.js version (should be 18+)
2. Delete `.next` and `node_modules`, reinstall
3. Run `npm run typecheck` to find TypeScript errors

### Static Export Issues

- Ensure `output: 'export'` is in `next.config.ts`
- Check for server-only code in pages
- API routes won't work in static export (expected)

### SEO Not Appearing

- Clear browser cache
- Use `view-source:` to check raw HTML
- Verify metadata in `app/layout.tsx`
- Check for client-side only rendering issues

## Rollback Plan

If deployment fails:

1. Revert to last working commit
2. Rebuild locally: `npm run build`
3. Test locally: `npx serve dist`
4. Deploy again

## Contact for Support

If you encounter issues:
- Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
- Open an issue on GitHub

---

Last updated: 2026-05-23
