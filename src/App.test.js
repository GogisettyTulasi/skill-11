import { render, screen } from '@testing-library/react';
import App from './App';

test('renders dashboard links', () => {
  render(<App />);
  expect(screen.getByText(/local users/i)).toBeInTheDocument();
  expect(screen.getByText(/users api/i)).toBeInTheDocument();
  expect(screen.getByText(/fake api posts/i)).toBeInTheDocument();
});
