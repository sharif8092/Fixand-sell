import {RepairPage} from '@/components/public-site/SafeSite';
import {appliances} from '@/components/public-site/site-data';
const appliance=appliances.find(a=>a.slug==='ac-repair')!;
export const metadata={title:appliance.title+' in Delhi NCR',description:appliance.description,alternates:{canonical:'/ac-repair'}};
export default function Page(){return <RepairPage appliance={appliance}/>}
