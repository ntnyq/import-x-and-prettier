import { defineConfig } from 'eslint/config'
import pluginImportX from 'eslint-plugin-import-x'

export default defineConfig([
  {
    plugins: {
      'import-x': pluginImportX,
    },
    rules: {
      'import-x/newline-after-import': 'error',
    },
  },
])
