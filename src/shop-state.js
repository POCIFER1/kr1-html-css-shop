export const storageKey = 'golden-drill.shop.v1';
export const maxQuantity = 99;

export function parseShop(raw) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    data = null;
  }

  return {
    favorites: [...new Set(Array.isArray(data?.favorites)
      ? data.favorites.filter((id) => typeof id === 'string') : [])],
    cart: Object.fromEntries(Object.entries(data?.cart ?? {}).filter(
      ([, quantity]) => Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity
    )),
    loyaltyMember: data?.loyaltyMember === true,
    profile: {
      name: typeof data?.profile?.name === 'string' ? data.profile.name : 'Иван Перьков',
      email: typeof data?.profile?.email === 'string' ? data.profile.email : '',
    },
  };
}

export function changeShop(state, action) {
  const { type, id } = action;
  switch (type) {
    case 'favorite':
      return {
        ...state,
        favorites: state.favorites.includes(id)
          ? state.favorites.filter((saved) => saved !== id) : [...state.favorites, id],
      };
    case 'quantity': {
      const cart = { ...state.cart };
      const quantity = (cart[id] ?? 0) + action.delta;
      if (quantity > 0) cart[id] = Math.min(quantity, maxQuantity);
      else delete cart[id];
      return { ...state, cart };
    }
    case 'remove': {
      const cart = { ...state.cart };
      delete cart[id];
      return { ...state, cart };
    }
    case 'profile':
      return { ...state, profile: action.profile };
    case 'join-loyalty':
      return { ...state, loyaltyMember: true };
    default:
      return state;
  }
}
