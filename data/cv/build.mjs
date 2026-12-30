import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync } from 'node:fs'

const editions = [
  { engine: 'pdflatex', name: 'cv', destination: 'static/uploads' },
  { engine: 'xelatex', name: 'cv-zh', destination: 'static/zh/uploads' },
]

mkdirSync('data/cv/build', { recursive: true })

// Resolve references on the second pass. Publish only after both editions succeed.
for (const { engine, name } of editions) {
  for (let pass = 0; pass < 2; pass++) {
    execFileSync(engine, [
      '-no-shell-escape', '-halt-on-error', '-file-line-error',
      '-interaction=nonstopmode', '-output-directory=data/cv/build', `data/cv/${name}.tex`,
    ], { stdio: 'inherit' })
  }
}

for (const { name, destination } of editions) {
  mkdirSync(destination, { recursive: true })
  copyFileSync(`data/cv/build/${name}.pdf`, `${destination}/cv.pdf`)
}
