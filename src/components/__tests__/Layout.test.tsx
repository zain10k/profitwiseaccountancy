import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { Layout } from '../Layout'

describe('Layout', () => {
  it('renders the header, navigation and footer around the page', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </BrowserRouter>
    )

    // The brand is shown as a logo image (header and footer), linking home
    const logos = screen.getAllByRole('img', { name: 'ProfitWise Accountants' })
    expect(logos.length).toBeGreaterThan(0)
    expect(logos[0].closest('a')).toHaveAttribute('href', '/')

    expect(screen.getAllByRole('link', { name: 'Home' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /020 8507 1303/ }).length).toBeGreaterThan(0)
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })
})
