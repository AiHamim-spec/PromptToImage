import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App', () => {
  it('renders PromptToImage title', () => {
    render(<App />);
    expect(screen.getByText('PromptToImage')).toBeInTheDocument();
  });

  it('renders health check section', () => {
    render(<App />);
    expect(screen.getByText('Server Health Check')).toBeInTheDocument();
  });
});
