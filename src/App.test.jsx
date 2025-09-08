import { expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Mock window.alert
window.alert = vi.fn();

test('renders dashboard and initial components', () => {
  render(<App />);
  expect(screen.getByText(/Dashboard/i)).toBeDefined();
  expect(screen.getByRole('heading', { name: /Payout Account/i })).toBeDefined();
  expect(screen.getByText(/Play our new Game!/i)).toBeDefined();
});

test('disables "Play Now" button initially', () => {
  render(<App />);
  const playButton = screen.getByRole('button', { name: /Play Now/i });
  expect(playButton).toHaveProperty('disabled', true);
});

test('enables "Play Now" button after submitting payout info', () => {
  render(<App />);

  // Initially, the button should be disabled
  const playButton = screen.getByRole('button', { name: /Play Now/i });
  expect(playButton).toHaveProperty('disabled', true);

  // Fill out the form
  fireEvent.change(screen.getByLabelText(/Account Holder Name/i), {
    target: { value: 'John Doe' },
  });
  fireEvent.change(screen.getByLabelText(/Bank Name/i), {
    target: { value: 'Test Bank' },
  });
  fireEvent.change(screen.getByLabelText(/Account Number/i), {
    target: { value: '123456789' },
  });
  fireEvent.change(screen.getByLabelText(/Routing Number/i), {
    target: { value: '987654321' },
  });

  // Submit the form
  const saveButton = screen.getByRole('button', { name: /Save/i });
  fireEvent.click(saveButton);

  // Now, the "Play Now" button should be enabled
  expect(playButton).toHaveProperty('disabled', false);
  expect(screen.getByText(/Your payout account is set up. You are ready to play!/i)).toBeDefined();
});
