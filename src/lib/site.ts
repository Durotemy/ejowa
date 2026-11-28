// Edit contact details and copy here.
export const site = {
  name: "Global Economy Designers",
  brand: "EJOWA Health & Beauty Solution",
  poweredBy: "Powered by AIM Global, Nigeria",
  // WhatsApp numbers in international format, digits only.
  whatsapp: ["2348114155533", "2348020310384"],
  // Applications are sent to this WhatsApp number.
  applicationsTo: "2348114155533",
};

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const formatPhone = (n: string) =>
  `+${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6, 9)} ${n.slice(9)}`;
