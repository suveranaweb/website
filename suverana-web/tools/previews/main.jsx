// Dev-only page (/tools/previews/) that draws the stand-in template designs.
// No longer used: public/primeri/*.webp now show the real demos. Not part of the build.
import { createRoot } from 'react-dom/client'
import TemplatePreview from './TemplatePreview.jsx'
import '../../src/index.css'

createRoot(document.getElementById('root')).render(
  ['01', '02', '03', '04', '05'].map((id) => (
    <div key={id} id={`t${id}`} style={{ width: 1440 }}>
      <TemplatePreview id={id} />
    </div>
  )),
)
