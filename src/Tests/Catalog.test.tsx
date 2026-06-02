import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MantineProvider } from '@mantine/core';
import Catalog from '../Modules/Catalog'; 
import '@testing-library/jest-dom'
import { CardProvider } from '../CardProvider';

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

vi.mock('ky', () => ({
  default: {
    get: vi.fn(() => ({
      json: vi.fn().mockResolvedValue([
        { id: 1, name: 'Broccoli - 1 kg', price: 5, image: 'broccoli.jpg', category: 'vegetables' },
        { id: 2, name: 'Tomato - 1 kg', price: 3, image: 'tomato.jpg', category: 'vegetables' }
      ])
    }))
  }
}));

describe('Модуль Catalog: Загрузка и Скелетоны', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('должен отображать ровно 8 скелетонов лоадера во время выполнения запроса', () => {
    render(
      <MantineProvider>
        <Catalog />
      </MantineProvider>
    );

    const loaders = screen.getAllByAltText('Loading...');
    expect(loaders.length).toBe(8);
  });

  it('должен скрывать лоадер и рендерить карточки товаров после успешного ответа от сервера', async () => {
    render(
      <MantineProvider>
        <CardProvider>
        <Catalog />
        </CardProvider>
      </MantineProvider>
    );

    const broccoli = await screen.findByText('Broccoli');
  expect(broccoli).toBeInTheDocument();

  expect(screen.getByText('Tomato')).toBeInTheDocument();
  expect(screen.queryByAltText('Loading...')).not.toBeInTheDocument();
});
});