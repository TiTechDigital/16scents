export const phone = "+355 69 317 9995";

/** Link that opens a WhatsApp chat with the shop, message already typed. */
export function whatsappLink(message: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
