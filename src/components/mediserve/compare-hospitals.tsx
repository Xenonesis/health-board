'use client'

import React from 'react'
import { Scale, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useComparisonStore } from '@/lib/comparison-store'
import { cn } from '@/lib/utils'

interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  description?: string
  rating: number
  reviews: number
  accredited?: boolean
  specialities?: string[]
}

export function CompareButton({ hospital }: { hospital: Hospital }) {
  const { hospitals, toggleHospital } = useComparisonStore()
  const selected = hospitals.some((h) => h.id === hospital.id)

  return (
    <Button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleHospital({
          id: hospital.id,
          name: hospital.name,
          location: hospital.location,
          country: hospital.country,
          image: hospital.image,
          rating: hospital.rating,
          reviews: hospital.reviews,
          accreditations: hospital.accredited ? 'JCI & NABH' : 'NABH Accredited',
          specialities: hospital.specialities,
          description: hospital.description,
        })
      }}
      variant={selected ? 'default' : 'outline'}
      size="sm"
      className={cn(
        'h-10 px-3.5 rounded-[4px] text-xs font-semibold transition-all duration-200 active:scale-95 cursor-pointer shadow-2xs hover:shadow-xs',
        selected
          ? 'bg-primary text-primary-foreground border-primary font-bold shadow-xs'
          : 'border-border bg-background hover:bg-accent hover:border-primary/40 text-foreground'
      )}
    >
      {selected ? (
        <>
          <Check className="mr-1.5 h-3.5 w-3.5" />
          Comparing
        </>
      ) : (
        <>
          <Scale className="mr-1.5 h-3.5 w-3.5 text-primary" />
          + Compare
        </>
      )}
    </Button>
  )
}

export function CompareBar() {
  return null
}
