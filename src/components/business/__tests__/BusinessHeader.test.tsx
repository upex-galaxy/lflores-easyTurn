import { render, screen } from '@testing-library/react';
import { BusinessHeader } from '../BusinessHeader';
import type { Business } from '@/lib/types';

describe('BusinessHeader', () => {
  const mockBusiness: Pick<Business, "name" | "logoUrl"> = {
    name: 'Test Business',
    logoUrl: 'https://example.com/logo.png',
  };

  it('renders the business name', () => {
    render(<BusinessHeader business={mockBusiness} />);
    expect(screen.getByText('Test Business')).toBeInTheDocument();
  });

  it('renders the business logo', () => {
    render(<BusinessHeader business={mockBusiness} />);
    const logo = screen.getByAltText('Test Business Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', 'https://example.com/logo.png');
  });

  it('renders a placeholder when there is no logo', () => {
    const businessWithoutLogo = { ...mockBusiness, logoUrl: undefined };
    render(<BusinessHeader business={businessWithoutLogo} />);
    expect(screen.getByText('T')).toBeInTheDocument();
  });
});
