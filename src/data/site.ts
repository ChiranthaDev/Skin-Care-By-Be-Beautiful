/**
 * Shop details. Edit anything here; the whole site follows.
 */
export const site = {
  name: "Be Beautiful by Ishanio",
  tagline: "Soft as a rose petal",
  /** Used for the sitemap and link previews. */
  url: "https://bebeautifullbyishanio.com",
  description:
    "Skincare by Ishanio, Sri Lanka. Night creams, serums, toner, soap, hair mask and slim tea, with islandwide delivery.",
  phone: "076 559 9267",
  /** International format, digits only. */
  whatsapp: "94765599267",
  email: "BeBeautifulByIshanio@gmail.com",
  address: "Colombo, Sri Lanka",
  hours: { days: "Monday to Friday", time: "9.00 am to 9.00 pm" },
  social: {
    facebook: "https://www.facebook.com/BeBeautifulByIshanio",
    instagram: "https://www.instagram.com/be_beautiful_by_ishanio/",
    /** Leave empty to hide. */
    tiktok: "",
    youtube: "",
  },
  freeDeliveryFrom: 10000,
  /** Shows "3 payments with Mintpay" next to prices. */
  mintpay: true,
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
