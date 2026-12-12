import nextVitals from 'eslint-config-next/core-web-vitals'

const config = [
  ...nextVitals,
  { ignores: ['.next/**', 'node_modules/**'] },
  // Plain <img> is deliberate: the site is static and images are pre-sized.
  { rules: { '@next/next/no-img-element': 'off' } },
]

export default config
