import { useState } from 'react';
import { Box, Text, Image, Group, rem } from '@mantine/core';
import { type Product } from '../Modules/Catalog';
import { useCard } from '../CardContext';
import Stepper from '../UI components/Stepper';
import Button from '../UI components/Button'; 

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCard } = useCard();
  
  const [quantity, setQuantity] = useState<number>(1);

  const cleanName = product.name.split(' - ')[0];

  const handleAddToCart = () => {
    addToCard(product, quantity);
    setQuantity(1); 
  };

  return (
    <Box
      style={{
        width: '100%',
        maxWidth: rem(302),
        height: rem(414),
        borderRadius: rem(24),
        padding: rem(16),
        backgroundColor: '#FFFFFF',
        border: '1px solid #F1F5F9',
        boxShadow: '0px 2px 8px 0px rgba(33, 37, 41, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: rem(16), 
        boxSizing: 'border-box',
        marginLeft: 'auto',
        marginRight: 'auto',
        
      }}
    >
      <Box
        style={{
          width: rem(276),
          height: rem(276),
          backgroundColor: '#FFFFFF',
          borderRadius: rem(8),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: rem(12),
          boxSizing: 'border-box'
        }}
      >
        <Image
          src={product.image}
          alt={cleanName}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }}
        />
      </Box>

      <Group
        justify="space-between"
        align="center"
        wrap="nowrap"
        style={{
          width: rem(270),
          height: rem(30),
          boxSizing: 'border-box'
        }}
      >

        <Group gap={rem(8)} align="baseline" wrap="nowrap">
          <Text
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600, 
              fontSize: rem(18),
              color: '#212529',
              lineHeight: '100%'
            }}
          >
            {cleanName}
          </Text>
          <Text
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400, 
              fontSize: rem(14),
              color: '#94A3B8',
              lineHeight: '100%'
            }}
          >
            1 kg
          </Text>
        </Group>

        <Stepper value={quantity} onChange={setQuantity} />
      </Group>

      <Group
        gap={rem(12)}
        wrap="nowrap"
        align="center"
        style={{
          width: rem(270),
          height: rem(44),
          boxSizing: 'border-box',
          marginTop: 'auto' 
        }}
      >

        <Text
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600, 
            fontSize: rem(20),
            color: '#212529',
            lineHeight: '100%',
            flexGrow: 1
          }}
        >
          $ {product.price}
        </Text>

        <Button onClick={handleAddToCart}>
          Add to cart
        </Button>
      </Group>
    </Box>
  );
}