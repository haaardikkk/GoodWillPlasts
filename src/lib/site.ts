export const SITE_URL = "https://www.goodwillplast.in";
export const PHONE = { tel: "tel:+919811347037", text: "+91 98113 47037", short: "98113 47037" };
export const PHONE2 = { tel: "tel:+917217679595", text: "+91 72176 79595" };
export const EMAIL = "goodwillplast2015@gmail.com";
export const MAPS_URL = "https://maps.app.goo.gl/6rbGfZPBKwKkZbjbA";
export const WHATSAPP_URL = "https://wa.me/919811347037";
export const INDIAMART_URL = "https://www.indiamart.com/goodwill-plast/";
export const EXT = { target: "_blank", rel: "noopener noreferrer" };

export const whatsapp = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
export const mailto = (subject: string, body: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const absolute = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path}`);
