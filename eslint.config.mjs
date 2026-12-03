import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: ['dist/**', '.next/**', '.wrangler/**', 'node_modules/**', 'graphify-out/**', 'next-env.d.ts'] },
]

export default config
