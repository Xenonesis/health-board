import { describe, it, expect, vi, beforeEach } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MedicalInquiryContainer } from './medical-inquiry-container'

beforeEach(() => {
  window.scrollTo = vi.fn()
  localStorage.clear()
})

describe('MedicalInquiryContainer', () => {
  it('renders Step 1 Personal Details by default', () => {
    render(<MedicalInquiryContainer />)
    expect(screen.getByText(/Tell Us About Yourself/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument()
  })

  it('renders Trust Sidebar with WhatsApp guidance', () => {
    render(<MedicalInquiryContainer />)
    expect(screen.getByText(/Need Instant Guidance\?/i)).toBeInTheDocument()
    expect(screen.getByText(/Chat on WhatsApp/i)).toBeInTheDocument()
  })

  it('shows validation errors when proceeding with empty required fields in Step 1', async () => {
    render(<MedicalInquiryContainer />)
    const nextBtn = screen.getByRole('button', { name: /Next: Medical Information/i })
    fireEvent.click(nextBtn)

    await waitFor(() => {
      expect(screen.getByText(/Please enter your full name/i)).toBeInTheDocument()
    })
  })

  it('advances to Step 2 when Step 1 is filled with valid data', async () => {
    const { container } = render(<MedicalInquiryContainer />)

    const nameInput = screen.getByLabelText(/Full Name/i)
    const emailInput = screen.getByLabelText(/Email Address/i)
    const phoneInput = container.querySelector('#phone') as HTMLInputElement
    const whatsappInput = container.querySelector('#whatsapp') as HTMLInputElement
    const ageInput = container.querySelector('#age') as HTMLInputElement
    const maleGenderBtn = screen.getByRole('button', { name: /^Male$/i })

    fireEvent.change(nameInput, { target: { value: 'Ahmed Al-Mansoor' } })
    fireEvent.change(emailInput, { target: { value: 'ahmed@example.com' } })
    fireEvent.change(phoneInput, { target: { value: '501234567' } })
    fireEvent.change(whatsappInput, { target: { value: '501234567' } })
    fireEvent.change(ageInput, { target: { value: '45' } })
    fireEvent.click(maleGenderBtn)

    const nextBtn = screen.getByRole('button', { name: /Next: Medical Information/i })
    fireEvent.click(nextBtn)

    await waitFor(() => {
      expect(screen.getByText(/Medical Requirement & Treatment/i)).toBeInTheDocument()
    })
  })
})
