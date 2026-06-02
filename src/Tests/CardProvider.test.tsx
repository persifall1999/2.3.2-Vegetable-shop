import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { MantineProvider } from '@mantine/core';
import { CardProvider } from '../CardProvider'; 
import { useCard } from '../CardContext';      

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
   

function TestComponent() {
  const { card, addToCard, updateQuantity, totalItems, totalPrice } = useCard();
  
  const sampleProduct = { id: 1, name: 'Broccoli - 1 kg', price: 5, image: 'img.jpg', category: 'vegetables' };

  return (
    <div>
      <div data-testid="total-items">{totalItems}</div>
      <div data-testid="total-price">{totalPrice}</div>
      <div data-testid="cart-length">{card.length}</div>
      
      <button onClick={() => addToCard(sampleProduct, 1)}>Add 1 Broccoli</button>
      <button onClick={() => addToCard(sampleProduct, 2)}>Add 2 More Broccoli</button>
      <button onClick={() => updateQuantity(1, 0)}>Remove Broccoli</button>
    </div>
  );
}

describe('Логика CardProvider', () => {
  const renderWithProvider = () => render(
    <MantineProvider>
      <CardProvider>
        <TestComponent />
      </CardProvider>
    </MantineProvider>
  );

  it('должен изначально создавать пустую корзину', () => {
    renderWithProvider();
    expect(screen.getByTestId('total-items').textContent).toBe('0');
    expect(screen.getByTestId('total-price').textContent).toBe('0');
  });

  it('должен корректно добавлять товар в корзину', async () => {
    
    const user = userEvent.setup();
    renderWithProvider();
    
    const addButton = screen.getByText('Add 1 Broccoli');
    await user.click(addButton);
    
    expect(screen.getByTestId('cart-length').textContent).toBe('1');
    expect(screen.getByTestId('total-items').textContent).toBe('1');
    expect(screen.getByTestId('total-price').textContent).toBe('5');
  });

  it('должен увеличивать количество при повторном добавлении', async () => {
    const user = userEvent.setup();
    renderWithProvider();
    
    const addOneBtn = screen.getByText('Add 1 Broccoli');
    const addTwoBtn = screen.getByText('Add 2 More Broccoli');

    await user.click(addOneBtn); 
    await user.click(addTwoBtn); 
    
    expect(screen.getByTestId('cart-length').textContent).toBe('1'); 
    expect(screen.getByTestId('total-items').textContent).toBe('3'); 
    expect(screen.getByTestId('total-price').textContent).toBe('15'); 
  });

  it('должен удалять товар из корзины при уменьшении количества до нуля', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const addOneBtn = screen.getByText('Add 1 Broccoli');
    const removeBtn = screen.getByText('Remove Broccoli');

    await user.click(addOneBtn);
    expect(screen.getByTestId('cart-length').textContent).toBe('1');

    await user.click(removeBtn); 
    expect(screen.getByTestId('cart-length').textContent).toBe('0');
    expect(screen.getByTestId('total-items').textContent).toBe('0');
  });
});