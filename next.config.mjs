// Prevent accidental Vercel production deployment with missing business contact details.
const phone = (process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+918809164703').replace(/[^+\d]/g, '');
const whatsapp = (process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || '918809164703').replace(/\D/g, '');
if (process.env.VERCEL_ENV === 'production' &&
  (!/^\+91[6-9]\d{9}$/.test(phone) || (whatsapp && !/^91[6-9]\d{9}$/.test(whatsapp)))) {
  throw new Error('Check the verified business phone and any optional WhatsApp number before production deployment.');
}
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{source:'/:path*',headers:[
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
      {key:'X-Frame-Options',value:'DENY'},
      {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}
    ]}];
  },
};
export default nextConfig;
