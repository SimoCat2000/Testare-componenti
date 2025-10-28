import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Welcome from './Welcome';

test('renders the welcome message with the given name', () => {
  render(<Welcome name="Simone" />);
  
  const message = screen.getByText('Benvenuto, Simone!');
  expect(message).toBeInTheDocument();
});
