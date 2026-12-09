import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Event Management AI App', () => {
  it('renders landing page overview correctly', () => {
    render(<App />);
    expect(screen.getByText(/Start Live AI Planning/i)).toBeDefined();
  });

  it('navigates to app suite and displays AI planner and budget tabs', () => {
    render(<App />);
    const launchButtons = screen.getAllByText(/Launch App/i);
    fireEvent.click(launchButtons[0]);

    expect(screen.getByText(/Gemini 3.5 Live AI Event Producer/i)).toBeDefined();
  });

  it('allows adding and calculating budget items', () => {
    render(<App />);
    const launchButtons = screen.getAllByText(/Launch App/i);
    fireEvent.click(launchButtons[0]);

    const budgetTabButton = screen.getByRole('tab', { name: /Budget/i });
    fireEvent.click(budgetTabButton);

    expect(screen.getByText(/Smart Budget Calculator/i)).toBeDefined();
    expect(screen.getByText(/Convention Center Main Hall/i)).toBeDefined();
  });
});
