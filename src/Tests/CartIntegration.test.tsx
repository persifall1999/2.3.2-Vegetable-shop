import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { MantineProvider, AppShell } from '@mantine/core';
import '@testing-library/jest-dom';
import { CardProvider } from '../CardProvider';
import Catalog from '../Modules/Catalog';
import Header from '../Modules/Header';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = MockResizeObserver;

vi.mock('ky', () => ({
  default: {
    get: vi.fn(() => ({
      json: vi.fn().mockResolvedValue([
        { id: 1, name: 'Broccoli - 1 kg', price: 5, image: 'broccoli.jpg', category: 'vegetables' }
      ])
    }))
  }
}));

describe('Интеграционный сценарий покупки товара', () => {
  it('должен добавлять товар в корзину, обновлять бадж в кпопке в Header и считать Total в попапе', async () => {
    const user = userEvent.setup();

    render(
      <MantineProvider>
        <CardProvider>
          <AppShell header={{ height: 59 }}>
            <AppShell.Header>
              <Header />
            </AppShell.Header>
            <AppShell.Main>
              <Catalog />
            </AppShell.Main>
          </AppShell>
        </CardProvider>
      </MantineProvider>
    );

    const broccoliTitle = await screen.findByText('Broccoli');
    expect(broccoliTitle).toBeInTheDocument();

    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument();

    const plusButton = screen.getAllByText('+')[0];
    await user.click(plusButton);

    const addToCartButton = screen.getAllByText('Add to cart')[0];
    await user.click(addToCartButton);

    const cartBadge = screen.getByText('2');
    expect(cartBadge).toBeInTheDocument();

    const cartButton = screen.getByTestId('header-cart-btn');
    await user.click(cartButton);

    const totalText = await screen.findByText('Total');
    expect(totalText).toBeInTheDocument();
    expect(screen.getByText('$ 10')).toBeInTheDocument();

  });
});