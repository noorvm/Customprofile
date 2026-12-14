
import { render, screen } from '@testing-library/react';
import Login from './Login';

describe('Login Component', () => {

  test('displays login heading', () => {
    render(<Login />);

    expect(
      screen.getByText('Login Page')
    ).toBeInTheDocument();
  });

  test('displays username input', () => {
    render(<Login />);

    expect(
      screen.getByPlaceholderText('Enter username')
    ).toBeInTheDocument();
  });

  test('displays password input', () => {
    render(<Login />);

    expect(
      screen.getByPlaceholderText('Enter password')
    ).toBeInTheDocument();
  });

  test('displays login button', () => {
    render(<Login />);

    expect(
      screen.getByRole('button', { name: 'Login' })
    ).toBeInTheDocument();
  });

});
