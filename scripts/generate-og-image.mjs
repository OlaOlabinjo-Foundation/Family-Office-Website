#!/usr/bin/env node
/**
 * Generates public/og-image.png (1200×630) from og-image.svg for LinkedIn/Facebook.
 * Requires: npm install (sharp is a devDependency)
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'

const root = resolve(import.meta.dirname, '..')
const svgPath = resolve(root, 'public/og-image.svg')
const pngPath = resolve(root, 'public/og-image.png')

if (!existsSync(svgPath)) {
  console.error('Missing public/og-image.svg')
  process.exit(1)
}

const svg = readFileSync(svgPath)

await sharp(svg, { density: 144 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(pngPath)

console.log('Generated public/og-image.png (1200×630)')
