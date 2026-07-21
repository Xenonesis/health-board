import { db } from '@/lib/db'

// Use picsum.photos with seeds for consistent, working images
// Use local generated images where available

async function main() {
  console.log('Updating image URLs...')

  const hospitals = await db.hospital.findMany()
  for (let i = 0; i < hospitals.length; i++) {
    const h = hospitals[i]
    await db.hospital.update({
      where: { id: h.id },
      data: { image: `https://picsum.photos/seed/hospital${i + 1}/800/600` }
    })
  }
  console.log(`Updated ${hospitals.length} hospital images`)

  const doctors = await db.doctor.findMany()
  const doctorImages = [
    '/images/doctor-portrait-1.jpg',
    '/images/doctor-portrait-2.jpg',
    '/images/doctor-portrait-3.jpg',
  ]
  for (let i = 0; i < doctors.length; i++) {
    const d = doctors[i]
    await db.doctor.update({
      where: { id: d.id },
      data: { image: doctorImages[i % doctorImages.length] }
    })
  }
  console.log(`Updated ${doctors.length} doctor images`)

  const testimonials = await db.testimonial.findMany()
  for (let i = 0; i < testimonials.length; i++) {
    const t = testimonials[i]
    await db.testimonial.update({
      where: { id: t.id },
      data: { image: `https://picsum.photos/seed/patient${i + 1}/400/400` }
    })
  }
  console.log(`Updated ${testimonials.length} testimonial images`)

  const destinations = await db.destination.findMany()
  for (let i = 0; i < destinations.length; i++) {
    const d = destinations[i]
    await db.destination.update({
      where: { id: d.id },
      data: { image: `https://picsum.photos/seed/${d.country.toLowerCase().replace(/\s/g, '')}/800/600` }
    })
  }
  console.log(`Updated ${destinations.length} destination images`)

  const articles = await db.article.findMany()
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i]
    await db.article.update({
      where: { id: a.id },
      data: { image: `https://picsum.photos/seed/article${i + 1}/800/600` }
    })
  }
  console.log(`Updated ${articles.length} article images`)

  console.log('All images updated!')
}

main().catch(console.error).finally(() => db.$disconnect())
