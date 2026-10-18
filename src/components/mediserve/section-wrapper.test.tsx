import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'

describe('SectionWrapper', () => {
  it('renders title and description', () => {
    render(
      <SectionWrapper title="Test Title" description="Test Description">
        <div data-testid="child">Child content</div>
      </SectionWrapper>,
    )
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
  })

  it('renders badge when provided', () => {
    render(
      <SectionWrapper title="Title" badge="MY BADGE">
        <div>Content</div>
      </SectionWrapper>,
    )
    expect(screen.getByText('MY BADGE')).toBeInTheDocument()
  })

  it('renders children', () => {
    render(
      <SectionWrapper title="Title">
        <div data-testid="child">Content</div>
      </SectionWrapper>,
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
  })

  it('applies the correct background class for linen variant', () => {
    const { container } = render(
      <SectionWrapper title="Title" variant="linen">
        <div>Content</div>
      </SectionWrapper>,
    )
    const section = container.querySelector('section')
    expect(section?.className).toContain('bg-background')
  })

  it('assigns the id prop', () => {
    const { container } = render(
      <SectionWrapper title="Title" id="test-section">
        <div>Content</div>
      </SectionWrapper>,
    )
    const section = container.querySelector('section')
    expect(section?.getAttribute('id')).toBe('test-section')
  })
})
