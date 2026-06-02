import { IconShoppingCart } from '@tabler/icons-react';
import { rem } from '@mantine/core';

interface CartIconProps {
  color?: string;
}

export default function CartIcon({ color = 'currentColor' }: CartIconProps) {
  return (
    <IconShoppingCart 
      color={color} 
      size={rem(16)} 
      stroke={1.67} 
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        opacity: 1
      }}
    />
  );
}