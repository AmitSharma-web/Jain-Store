export const money = (value) =>
  `Rs ${Number(value || 0).toLocaleString('en-PK', { maximumFractionDigits: 0 })}`;

export const formatDate = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const digits = (value) => String(value || '').replace(/[^\d]/g, '');

export const waLink = (number, text) => {
  const cleaned = digits(number);
  const full = cleaned.length === 10 ? `91${cleaned}` : cleaned;
  return `https://wa.me/${full}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};

export const telLink = (phone) => `tel:${String(phone || '').replace(/[^\d+]/g, '')}`;

export const whatsappProductMessage = (settings, product) =>
  `Assalam-o-Alaikum ${settings?.storeName || 'Meri Bulbul'}! I'm interested in "${product.name}" (${money(
    product.price
  )} ${product.unit}). Could you share availability and delivery details?`;

export const whatsappGeneralMessage = (settings) =>
  `Assalam-o-Alaikum ${settings?.storeName || 'Meri Bulbul'}! I'd love some help choosing a fabric. Could we chat?`;
