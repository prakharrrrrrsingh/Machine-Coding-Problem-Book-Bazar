import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Book Bazaar title', () => {
  render(<App />);
  expect(screen.getByText(/Book Bazaar/i)).toBeInTheDocument();
});
