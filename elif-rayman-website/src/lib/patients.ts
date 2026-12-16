export function loopPhotos<T>(photos: readonly T[]) {
  if (!photos.length) return [];
  let repetitions = 1;
  // Repeat the complete sequence to fit both two- and three-slide groups without blanks.
  while ((photos.length * repetitions) % 6 !== 0 || photos.length * repetitions < 6) repetitions++;
  return Array.from({ length: repetitions }, () => photos).flat();
}
