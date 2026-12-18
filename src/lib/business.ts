export const business={
  name:'GTB AUTO',
  street:'7330 Macleod Trl SE',
  city:'Calgary',
  region:'AB',
  postal:'T2H 0L8',
  country:'Canada',
  experience:'80 years in business',
} as const;
export const fullAddress=`${business.street}, ${business.city}, ${business.region} ${business.postal}, ${business.country}`;
export const directionsUrl='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(fullAddress);
export const europeanUrl='/services/european-car-specialists-calgary/';
export const europeanBooking='/book-appointment/?service='+encodeURIComponent('European Car Specialists');
export const phoneDisplay='+1 (403) 334-8473';
export const phoneHref='tel:+14033348473';
export const email='info@gtbauto.ca';
export const bookingUrl='/book-appointment/';
export const bookService=(service:string,detail?:string)=>bookingUrl+'?service='+encodeURIComponent(service)+(detail?'&detail='+encodeURIComponent(detail):'');
