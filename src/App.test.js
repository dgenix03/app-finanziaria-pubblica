import { render, screen } from '@testing-library/react';
import App from './App';

// Mock Vercel Speed Insights
jest.mock('@vercel/speed-insights/react', () => ({
  SpeedInsights: () => null,
}));

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
