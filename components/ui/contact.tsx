import {company} from '@/config/company';

export function BusinessAddress(){
 return <address>{company.address.line1}<br/>{company.address.line2}<br/>{company.address.country}</address>
}
export function ContactLinks(){
 return <p className="contact-links">Phone: <a href={company.phoneHref}>{company.phone}</a><br/>Email: <a href={'mailto:'+company.email}>{company.email}</a></p>
}
