const sharp = require('sharp')
const path = require('path')

const pub = (f) => path.join(__dirname, '..', 'public', f)

async function run() {
  const favicon = sharp(pub('favicon.svg'))
  const ogImage = sharp(pub('og-image.svg'))

  await Promise.all([
    // Favicon sizes
    favicon.clone().resize(16, 16).png().toFile(pub('favicon-16x16.png')),
    favicon.clone().resize(32, 32).png().toFile(pub('favicon-32x32.png')),
    favicon.clone().resize(180, 180).png().toFile(pub('favicon-180x180.png')),
    favicon.clone().resize(192, 192).png().toFile(pub('favicon-192x192.png')),
    favicon.clone().resize(512, 512).png().toFile(pub('favicon-512x512.png')),

    // OG image
    ogImage.clone().resize(1200, 630).png().toFile(pub('og-image.png')),
  ])

  // favicon.ico from 32x32
  await sharp(pub('favicon-32x32.png')).toFile(pub('favicon.ico'))

  console.log('Assets generated successfully.')
}

run().catch((err) => { console.error(err); process.exit(1) })
