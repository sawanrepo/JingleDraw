import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../app/App';

describe('LandingPage', () => {
  it('renders the application header, value propositions, and privacy summary', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByText('Secret Santa, Sorted')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Gift exchanges without awkward pairings, leaks, or chaotic redraws/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Constraint-aware matching')).toBeInTheDocument();
    expect(screen.getByText('Private by architecture')).toBeInTheDocument();
    expect(screen.getByText('Minimum-disruption recovery')).toBeInTheDocument();
  });

  it('renders a 404 view for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: /Page not found/i }),
    ).toBeInTheDocument();
  });
});
