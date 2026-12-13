export const getWhatsAppUrl = (
  message = "Hello Sharvi Digital Solutions, I would like to discuss growing my business online.",
  customNumber
) => {
  const number = (
    customNumber ||
    import.meta.env.VITE_WHATSAPP_NUMBER ||
    "918999413686"
  ).replace(/[^\d]/g, "");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
