/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local product images only for Phase 1. When real product photography
    // or a CDN (Supabase Storage / Cloudinary) is added later, list the
    // remote domain(s) here.
    formats: ["image/avif", "image/webp"],
    // Phase 1 product art is original SVG illustration, not user-uploaded
    // content, so allowing SVG through the optimizer is safe here.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
