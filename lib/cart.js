import { auth } from "./firebase";

const guestCartKey = "cart_guest";

export function getCartKey(user) {
  return user ? `cart_${user.uid}` : guestCartKey;
}

export function readCart(key) {
  try {
    const items = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(items)) return [];

    return items
      .filter((item) => item?.id != null && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0)
      .map((item) => ({
        ...item,
        quantity: Number(item.quantity),
        selected: item.selected ?? true,
      }));
  } catch {
    return [];
  }
}

export function writeCart(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

export async function addProductToCart({ id, name, price, image }) {
  await auth.authStateReady();

  const key = getCartKey(auth.currentUser);
  const items = readCart(key);
  const existing = items.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ id, name, price, image, quantity: 1, selected: true });
  }

  writeCart(key, items);
}

export function mergeGuestCart(user) {
  const guestItems = readCart(guestCartKey);
  if (guestItems.length === 0) return;

  const key = getCartKey(user);
  const itemsById = new Map(readCart(key).map((item) => [item.id, item]));

  for (const guestItem of guestItems) {
    const existing = itemsById.get(guestItem.id);
    if (existing) {
      existing.quantity += guestItem.quantity;
    } else {
      itemsById.set(guestItem.id, guestItem);
    }
  }

  writeCart(key, [...itemsById.values()]);
  localStorage.removeItem(guestCartKey);
}
