import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync } from 'node:fs'

mkdirSync('data/cv/build', { recursive: true })

// Resolve references on the second pass. Publish only after both passes succeed.
for (let pass = 0; pass < 2; pass++) {
  execFileSync('pdflatex', [
    '-no-shell-escape', '-halt-on-error', '-file-line-error',
    '-interaction=nonstopmode', '-output-directory=data/cv/build', 'data/cv/cv.tex',
  ], { stdio: 'inherit' })
}

mkdirSync('static/uploads', { recursive: true })
copyFileSync('data/cv/build/cv.pdf', 'static/uploads/cv.pdf')
