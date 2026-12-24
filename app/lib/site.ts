export const SITE = {
  name: "Kusoto Residence",
  phoneDisplay: "0916 772 9630",
  phoneHref: "tel:+2349167729630",
  whatsappBase: "https://wa.me/2349167729630?text=",
  location: "Abuja, Nigeria",
};

export function whatsappLink(message: string) {
  return `${SITE.whatsappBase}${encodeURIComponent(message)}`;
}
