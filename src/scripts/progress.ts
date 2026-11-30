export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const ramp = (n: number, start: number, end: number) => clamp((n - start) / (end - start));
export const mix = (a: number, b: number, n: number) => a + (b - a) * n;
export const ease = (n: number) => n * n * (3 - 2 * n);
