import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';
import { getHealth } from './services/healthService.js';

vi.mock('./services/healthService.js', () => ({
  getHealth: vi.fn(),
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows when the API responds', async () => {
    getHealth.mockResolvedValue({ status: 'UP', application: 'VetTurnos API' });

    render(<App />);

    expect(await screen.findByText('API conectada')).toBeInTheDocument();
  });

  it('shows an actionable message when the API is unavailable', async () => {
    getHealth.mockRejectedValue(new Error('Network Error'));

    render(<App />);

    expect(
      await screen.findByText(
        'No se pudo conectar con la API. Verificá que el backend esté iniciado.',
      ),
    ).toBeInTheDocument();
  });
});
