import type { Metadata } from 'next';
import { siteUrl,indexable,company } from '@/config/company';
import { photo } from '@/config/content';
export function metadata(title:string,description:string,path:string,image?:number):Metadata{
 const url=siteUrl?siteUrl+path:undefined;
 return {title,description,alternates:url?{canonical:url}:undefined,robots:{index:indexable,follow:indexable},openGraph:{title:title+' | GS Expedites',description,url,siteName:company.name,locale:'en_CA',type:'website',...(image?{images:[{url:photo(image),alt:'Freight transportation'}]}:{})},twitter:{card:'summary_large_image',title,description,...(image?{images:[photo(image)]}:{})}};
}
export function schema(data:Record<string,unknown>){return JSON.stringify(data).replace(/</g,'\\u003c');}
export function breadcrumbSchema(items:{name:string;href:string}[]){return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:siteUrl+item.href}))};}
