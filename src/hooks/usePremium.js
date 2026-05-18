// Reserved for future subscription / revenue logic.
// The MVP ships free for all users; swap the returned flags when billing is wired up.
export function usePremium() {
  return { isPremium: false };
}
