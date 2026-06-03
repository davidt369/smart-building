/** Generador pseudoaleatorio determinista por semilla (estable entre renders). */
export function createPrng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

export function deviceSeed(device) {
  if (!device?.id) return 42;
  let h = 0;
  const str = String(device.id);
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h || 1;
}
