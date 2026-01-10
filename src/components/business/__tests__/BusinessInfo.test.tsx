import { render, screen } from '@testing-library/react';
import { BusinessInfo } from '../BusinessInfo';
import type { Business } from '@/lib/types';

describe('BusinessInfo', () => {
  const mockBusiness: Pick<Business, "contactInfo" | "description"> = {
    contactInfo: {
      address: '123 Main St',
      phone: '555-1234',
      email: 'test@example.com',
    },
    description: 'A great place to do business.',
  };

  it('renders the business address and phone', () => {
    render(<BusinessInfo business={mockBusiness} />);
    expect(screen.getByText('123 Main St | 555-1234')).toBeInTheDocument();
  });

  it('renders the business description', () => {
    render(<BusinessInfo business={mockBusiness} />);
    expect(screen.getByText('A great place to do business.')).toBeInTheDocument();
  });
});
