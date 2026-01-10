import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from '../page';

// Mock window.alert
global.alert = jest.fn();

describe('LoginPage', () => {
  beforeEach(() => {
    // Reset mocks before each test
    (global.alert as jest.Mock).mockClear();
  });

  it('renders the login form', () => {
    render(<LoginPage />);
    expect(screen.getByRole('heading', { name: 'Iniciar Sesión' })).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Contraseña')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Iniciar Sesión' })).toBeInTheDocument();
  });

  it('allows the user to type in the email and password fields', () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText('Email') as HTMLInputElement;
    const passwordInput = screen.getByLabelText('Contraseña') as HTMLInputElement;

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
  });

  it('shows an error message if the form is submitted with empty fields', async () => {
    render(<LoginPage />);
    const loginButton = screen.getByRole('button', { name: 'Iniciar Sesión' });

    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Por favor, ingresa tu email y contraseña.')).toBeInTheDocument();
    });
  });

  it('shows a loading state and then a success message on valid submission', async () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Contraseña');
    const loginButton = screen.getByRole('button', { name: 'Iniciar Sesión' });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(loginButton);

    // Check for loading state
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Iniciando...' })).toBeInTheDocument();
    });

    // Check for success alert
    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith('¡Inicio de sesión exitoso! (simulado)');
    });

    // Check if the form is reset
    await waitFor(() => {
      expect((screen.getByLabelText('Email') as HTMLInputElement).value).toBe('');
      expect((screen.getByLabelText('Contraseña') as HTMLInputElement).value).toBe('');
    });
  });
});
