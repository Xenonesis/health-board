import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { procedurePriceInr } from '@/lib/procedure-price'
import { USD_TO_INR_RATE } from '@/lib/utils'

// Cost calculation based on procedure base price + destination multiplier + room type + duration
const destinationMultipliers: Record<string, number> = {
  India: 1.0,
  Turkey: 1.25,
  Thailand: 1.35,
  UAE: 1.6,
  Spain: 1.9,
}

const roomTypeMultipliers: Record<string, number> = {
  'Shared Ward': 1.0,
  'Private Room': 1.15,
  'Deluxe Room': 1.3,
  'VIP Suite': 1.6,
}

const companionOptions = [
  { id: 'none', label: 'None', cost: 0 },
  { id: '1', label: '1 Companion', cost: 8000 },
  { id: '2', label: '2 Companions', cost: 16000 },
  { id: '3', label: '3 Companions', cost: 24000 },
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const procedureId = searchParams.get('procedureId')
    const destination = searchParams.get('destination')
    const roomType = searchParams.get('roomType') || 'Private Room'
    const companions = searchParams.get('companions') || 'none'
    const days = parseInt(searchParams.get('days') || '7')

    if (!procedureId || !destination) {
      return NextResponse.json(
        { error: 'procedureId and destination are required' },
        { status: 400 }
      )
    }

    const procedure = await db.procedure.findUnique({ where: { id: procedureId } })
    if (!procedure) {
      return NextResponse.json({ error: 'Procedure not found' }, { status: 404 })
    }

    const currency = searchParams.get('currency') || 'INR'
    const isINR = currency === 'INR'
    // Rows store a USD starting price plus an INR companion figure; normalise to
    // INR first so the multipliers never mix currencies.
    const baseInr = procedurePriceInr(procedure)
    const basePrice = isINR ? baseInr : Math.round(baseInr / USD_TO_INR_RATE)
    const destMultiplier = destinationMultipliers[destination] || 1.0
    const roomMultiplier = roomTypeMultipliers[roomType] || 1.15
    const companion = companionOptions.find(c => c.id === companions) || companionOptions[0]

    const medicalCost = Math.round(basePrice * destMultiplier * roomMultiplier)
    const accommodationRate = isINR ? 1200 : 120
    const logisticsRate = isINR ? 500 : 45

    const accommodationCost = Math.round(days * accommodationRate)
    const companionCost = isINR ? companion.cost : Math.round(companion.cost / USD_TO_INR_RATE)
    const logisticsCost = Math.round(days * logisticsRate)
    const mediserveDiscount = Math.round(medicalCost * 0.05) // 5% discount

    const total = medicalCost + accommodationCost + companionCost + logisticsCost - mediserveDiscount
    const grandTotal = Math.max(total, 0)

    return NextResponse.json({
      breakdown: {
        procedure: medicalCost,
        medical: medicalCost,
        room: accommodationCost,
        accommodation: accommodationCost,
        companions: companionCost,
        logistics: logisticsCost,
        discount: mediserveDiscount,
      },
      total: grandTotal,
      currency,
      procedure: procedure.name,
      procedureName: procedure.name,
      destination,
      roomType,
      days,
      companions: companion.label,
      note: 'Estimate only. Final cost varies based on individual case complexity. Get a free quote for an exact estimate.',
    })
  } catch (error) {
    console.error('Cost calculation failed:', error)
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  // Allow POST with JSON body too
  try {
    const body = await request.json()
    const { procedureId, destination, roomType = 'Private Room', companions = 'none', days = 7, currency: reqCurrency } = body

    if (!procedureId || !destination) {
      return NextResponse.json(
        { error: 'procedureId and destination are required' },
        { status: 400 }
      )
    }

    const procedure = await db.procedure.findUnique({ where: { id: procedureId } })
    if (!procedure) {
      return NextResponse.json({ error: 'Procedure not found' }, { status: 404 })
    }

    const currency = reqCurrency || 'INR'
    const isINR = currency === 'INR'
    const baseInr = procedurePriceInr(procedure)
    const basePrice = isINR ? baseInr : Math.round(baseInr / USD_TO_INR_RATE)
    const destMultiplier = destinationMultipliers[destination] || 1.0
    const roomMultiplier = roomTypeMultipliers[roomType] || 1.15
    const companion = companionOptions.find(c => c.id === companions) || companionOptions[0]

    const accommodationRate = isINR ? 1200 : 120
    const logisticsRate = isINR ? 500 : 45

    const medicalCost = Math.round(basePrice * destMultiplier * roomMultiplier)
    const accommodationCost = Math.round(days * accommodationRate)
    const companionCost = isINR ? companion.cost : Math.round(companion.cost / USD_TO_INR_RATE)
    const logisticsCost = Math.round(days * logisticsRate)
    const mediserveDiscount = Math.round(medicalCost * 0.05)

    const total = Math.max(medicalCost + accommodationCost + companionCost + logisticsCost - mediserveDiscount, 0)

    return NextResponse.json({
      breakdown: {
        procedure: medicalCost,
        medical: medicalCost,
        room: accommodationCost,
        accommodation: accommodationCost,
        companions: companionCost,
        logistics: logisticsCost,
        discount: mediserveDiscount,
      },
      total,
      currency,
      procedure: procedure.name,
      procedureName: procedure.name,
      destination,
      roomType,
      days,
      companions: companion.label,
      note: 'Estimate only. Final cost varies based on individual case complexity. Get a free quote for an exact estimate.',
    })
  } catch (error) {
    console.error('Cost calculation failed:', error)
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 })
  }
}
