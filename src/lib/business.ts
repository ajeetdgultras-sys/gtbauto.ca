export const business={
  name:'GTB AUTO',
  street:'7330 Macleod Trl SE',
  city:'Calgary',
  region:'AB',
  postal:'T2H 0L8',
  country:'Canada',
  experience:'80+ years of combined technical experience with European cars',
} as const;
export const fullAddress=`${business.street}, ${business.city}, ${business.region} ${business.postal}, ${business.country}`;
export const directionsUrl='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(fullAddress);
export const europeanUrl='/services/european-car-specialists-calgary/';
export const europeanBooking='/book-appointment/?service='+encodeURIComponent('European Car Specialists');
export const phoneNumbers=[
  {display:'(587) 742-8473',href:'tel:+15877428473',e164:'+15877428473'},
  {display:'(403) 334-8473',href:'tel:+14033348473',e164:'+14033348473'},
] as const;
export const phoneDisplay=phoneNumbers[0].display;
export const phoneHref=phoneNumbers[0].href;
export const phoneText=phoneNumbers.map(p=>p.display).join(' or ');
export const email='info@gtbauto.ca';
export const bookingUrl='/book-appointment/';
export const bookService=(service:string,detail?:string)=>bookingUrl+'?service='+encodeURIComponent(service)+(detail?'&detail='+encodeURIComponent(detail):'');
