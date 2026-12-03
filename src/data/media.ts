// Approved audio and video derivatives. A name that is not here stops the build.
const files = import.meta.glob<string>('../assets/trabajos/**/*.{mp4,mp3}', { eager: true, query: '?url', import: 'default' });

export function mediaUrl(name: string) {
  const url = files['../assets/trabajos/' + name];
  if (!url) throw new Error('Falta el medio: ' + name);
  return url;
}
