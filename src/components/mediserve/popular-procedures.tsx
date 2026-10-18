'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

// 4 Columns × 4 Items with Authentic Clinical Photography
const columns = [
  // Column 1: Orthopedics
  [
    {
      title: 'Orthopedics',
      speciality: 'Orthopedics',
      image: '/images/procedures/orthopedics.jpg',
    },
    {
      title: 'Knee Replacement',
      speciality: 'Orthopedics',
      image: '/images/procedures/knee-replacement.jpg',
    },
    {
      title: 'Hip Replacement',
      speciality: 'Orthopedics',
      image: '/images/procedures/hip-replacement.jpg',
    },
    {
      title: 'Spinal Surgery',
      speciality: 'Orthopedics',
      image: '/images/procedures/spinal-surgery.jpg',
    },
  ],

  // Column 2: Oncology
  [
    {
      title: 'Oncology',
      speciality: 'Oncology',
      image: '/images/procedures/oncology.jpg',
    },
    {
      title: 'Lung Cancer',
      speciality: 'Oncology',
      image: '/images/procedures/lung-cancer.jpg',
    },
    {
      title: 'Breast Cancer',
      speciality: 'Oncology',
      image: '/images/procedures/breast-cancer.jpg',
    },
    {
      title: 'Prostate Cancer',
      speciality: 'Oncology',
      image: '/images/procedures/prostate-cancer.jpg',
    },
  ],

  // Column 3: Cardiology
  [
    {
      title: 'Cardiology',
      speciality: 'Cardiology',
      image: '/images/procedures/cardiology.jpg',
    },
    {
      title: 'Angioplasty',
      speciality: 'Cardiology',
      image: '/images/procedures/angioplasty.jpg',
    },
    {
      title: 'CABG',
      speciality: 'Cardiology',
      image: '/images/procedures/cabg.jpg',
    },
    {
      title: 'VSD Closure',
      speciality: 'Cardiology',
      image: '/images/procedures/vsd-closure.jpg',
    },
  ],

  // Column 4: Neurology
  [
    {
      title: 'Neurology',
      speciality: 'Neurology',
      image: '/images/procedures/neurology.jpg',
    },
    {
      title: 'Brain Tumor',
      speciality: 'Neurology',
      image: '/images/procedures/brain-tumor.jpg',
    },
    {
      title: 'Cerebral Aneurysm',
      speciality: 'Neurology',
      image: '/images/procedures/cerebral-aneurysm.jpg',
    },
    {
      title: 'Gamma Knife',
      speciality: 'Neurology',
      image: '/images/procedures/gamma-knife.jpg',
    },
  ],
]

export function PopularProcedures() {
  return (
    <section id="procedures" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-[#0c0c0c] border-b border-border transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Title — Distinctive Medical Cyan/Sky Blue Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-[#0084d1] dark:text-[#38bdf8] tracking-tight">
            Popular Procedures
          </h2>
        </div>

        {/* 4-Column Grid × 4 Rows of Medical Procedures */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-y-12">
          {columns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col space-y-9">
              {column.map((item) => {
                const doctorsHref = `/doctors?speciality=${encodeURIComponent(item.speciality)}`
                const hospitalsHref = `/hospitals?speciality=${encodeURIComponent(item.speciality)}`
                const treatmentHref = `/treatments?search=${encodeURIComponent(item.title)}`

                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-3.5 p-2.5 -m-1 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/60 hover:shadow-xs transition-all duration-200 cursor-pointer"
                  >
                    {/* Authentic Procedure Photo */}
                    <div className="shrink-0 w-13 h-13 sm:w-14 sm:h-14 rounded-xl overflow-hidden relative shadow-xs border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 transition-all duration-300 ease-out group-hover:scale-108 group-hover:shadow-md">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>

                    {/* Content: Title and Doctor/Hospital Links */}
                    <div className="flex flex-col items-start leading-snug pt-0.5 min-w-0">
                      <Link
                        href={treatmentHref}
                        className="text-[17px] font-bold text-[#1f2937] dark:text-[#f1f5f9] group-hover:text-[#0084d1] dark:group-hover:text-sky-400 transition-colors truncate max-w-full"
                      >
                        {item.title}
                      </Link>

                      <div className="flex flex-col items-start gap-0.5 mt-1">
                        <Link
                          href={doctorsHref}
                          className="text-[13px] text-[#0084d1] dark:text-sky-400 hover:text-[#005f96] dark:hover:text-sky-300 hover:underline transition-colors"
                        >
                          Top Doctors
                        </Link>
                        <Link
                          href={hospitalsHref}
                          className="text-[13px] text-[#0084d1] dark:text-sky-400 hover:text-[#005f96] dark:hover:text-sky-300 hover:underline transition-colors"
                        >
                          Top Hospitals
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Red Centered CTA Button: View All Procedures */}
        <div className="mt-14 md:mt-16 flex justify-center">
          <Link
            href="/treatments"
            className="inline-flex items-center justify-center bg-[#d32f2f] hover:bg-[#b71c1c] text-white text-sm font-semibold px-8 py-3 rounded-[3px] shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            View All Procedures
          </Link>
        </div>
      </div>
    </section>
  )
}
