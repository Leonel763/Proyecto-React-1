import { render, screen } from '@testing-library/react';
import App from './App';

test('renders dashboard title', () => {
  render(<App />);
  const titleElement = screen.getByText(/clima, cambio y tareas en un solo lugar/i);
  expect(titleElement).toBeInTheDocument();
});
