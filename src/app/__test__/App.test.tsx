import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

describe('Renders main page correctly', async () => {
  it('Should render the page correctly', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    const sidebarItem = await screen.queryByText('Button');

    expect(sidebarItem).toBeInTheDocument();
  });
});
