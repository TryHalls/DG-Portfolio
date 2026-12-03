export const home = {
  name: 'Dylan Gil',
  heading: 'Aprendo, construyo y comparto el proceso.',
  summary: 'Soy Dylan Gil, estudiante de Marketing Digital en Educar Sin Fronteras.',
  caseId: 'identidad-dg',
  phases: [
    {
      label: 'Construcción de marca',
      title: 'Una firma propia.',
      text: 'Mis iniciales se unen en un monograma. El champán y el jade dan a cada parte su propio contraste.',
    },
    {
      label: 'Identidad verbal',
      title: 'Una manera de contar.',
      text: 'El mismo concepto guía la voz de DG y la forma de presentar lo que aprendo en el curso.',
    },
  ],
} as const;

export const palette = [
  { name: 'Fondo', color: '#0C1115' },
  { name: 'Superficie', color: '#182128' },
  { name: 'Texto', color: '#F1F0EA' },
  { name: 'Champán', color: '#D2AD7B' },
  { name: 'Jade', color: '#6DB59D' },
] as const;

export function caseHref(id: string) {
  return '/trabajos/' + id + '/';
}

// Public channels confirmed by Dylan on 30/11/2026.
export const contact = {
  email: 'contacdylang@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dylan-gil-157029340',
};
