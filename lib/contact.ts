export const contactPhone = "+51 996 132 952";
export const internationalPhone = contactPhone.replaceAll(" ", "");
export const whatsappUrl = `https://wa.me/${internationalPhone.slice(1)}`;
