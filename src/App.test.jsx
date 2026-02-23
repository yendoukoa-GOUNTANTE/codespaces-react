import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders global security management title', () => {
  render(<App />);
  const titleElement = screen.getByText(/global security management/i);
  expect(titleElement).toBeDefined();
});

test('renders military assistance role', () => {
  render(<App />);
  const roleElement = screen.getByText(/military assistance/i);
  expect(roleElement).toBeDefined();
});
