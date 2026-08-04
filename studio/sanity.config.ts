import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {codeInput} from '@sanity/code-input'
import {schemaTypes} from './schemaTypes'
import {structure} from './deskStructure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || ''
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'kondo-blog',
  title: '近藤泰樹 個人ブログ',
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool(), codeInput()],
  schema: {
    types: schemaTypes,
  },
})
