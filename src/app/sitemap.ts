import type {MetadataRoute} from 'next';
import {appliances,business} from '@/components/public-site/site-data';
export default function sitemap():MetadataRoute.Sitemap{return ['', '/services','/contact','/rentals','/refurbished',...appliances.map(a=>'/'+a.slug),'/policies/privacy-policy','/policies/terms-and-conditions','/policies/warranty-policy','/policies/cancellation-policy'].map(route=>({url:business.site+route}))}
