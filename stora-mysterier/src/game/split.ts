/** Return 0-based fragment indexes visible to a player slot. */
export function fragmentIndexesForSlot(
  fragmentCount: number,
  playerCount: number,
  slot: number,
): number[] {
  if (fragmentCount <= 0) return [];
  if (playerCount <= 1) {
    return Array.from({ length: fragmentCount }, (_, index) => index);
  }
  const indexes: number[] = [];
  for (let index = 0; index < fragmentCount; index += 1) {
    if ((index % playerCount) + 1 === slot) indexes.push(index);
  }
  return indexes;
}

export function distributeFragments(fragmentCount: number, playerCount: number): number[][] {
  const count = Math.max(1, Math.min(4, playerCount));
  return Array.from({ length: count }, (_, index) =>
    fragmentIndexesForSlot(fragmentCount, count, index + 1),
  );
}
