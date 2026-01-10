import { render, screen } from '@testing-library/react';
import { ServiceList } from '../ServiceList';
import type { Service } from '@/lib/types';

describe('ServiceList', () => {
  const mockServices: Service[] = [
    { id: '1', name: 'Service 1', durationMinutes: 30, price: 50 },
    { id: '2', name: 'Service 2', durationMinutes: 60, price: 100 },
  ];

  it('renders a list of services', () => {
    render(<ServiceList services={mockServices} />);
    expect(screen.getByText('Service 1')).toBeInTheDocument();
    expect(screen.getByText('30 min - $50.00')).toBeInTheDocument();
    expect(screen.getByText('Service 2')).toBeInTheDocument();
    expect(screen.getByText('60 min - $100.00')).toBeInTheDocument();
  });

  it('renders a message when there are no services', () => {
    render(<ServiceList services={[]} />);
    expect(screen.getByText('No hay servicios disponibles en este momento.')).toBeInTheDocument();
  });

  it('renders the correct number of services', () => {
    render(<ServiceList services={mockServices} />);
    const serviceCards = screen.getAllByRole('heading', { level: 3 });
    expect(serviceCards).toHaveLength(2);
  });
});
