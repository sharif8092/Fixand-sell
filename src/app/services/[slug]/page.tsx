import {notFound,permanentRedirect} from 'next/navigation';
import {appliances} from '@/components/public-site/site-data';
const aliases:Record<string,string>={'ac-repair-service':'/ac-repair','ac-gas-filling':'/ac-repair','ac-maintenance':'/ac-repair','ac-installation':'/ac-repair','ac-amc-service':'/ac-repair','ac-on-rent':'/rentals','old-ac-buy-sell':'/refurbished','appliance-rentals':'/rentals','water-purifier-repair':'/ro-repair','ro-service':'/ro-repair'};
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const route=aliases[slug]|| (appliances.some(a=>a.slug===slug)?'/'+slug:undefined);if(!route)notFound();permanentRedirect(route)}
