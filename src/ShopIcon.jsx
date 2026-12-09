const paths = {
  heart: 'M20.8 8.6c0 3.8-8.8 9.4-8.8 9.4s-8.8-5.6-8.8-9.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.8 1.6Z',
  cart: 'M3 4h2l2.2 10.1a1 1 0 0 0 1 .8h9.4a1 1 0 0 0 1-.7L21 7H6m3 13h.01M17 20h.01',
  account: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0',
};

export default function ShopIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
