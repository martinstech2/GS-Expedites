import Link from 'next/link';
import Image from 'next/image';
import {company} from '@/config/company';
export function Brand({light=false}:{light?:boolean}){
 return <Link href="/" className={'brand '+(light?'brand-light':'')} aria-label={company.name+' home'}>
  <Image src={company.logo} alt="GS Expedite" width={660} height={132} sizes="(max-width: 760px) 205px, (max-width: 1240px) 220px, 250px" loading={light?'lazy':'eager'} unoptimized/>
 </Link>
}
