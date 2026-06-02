import { Button as MantineButton, Text, rem, Group } from '@mantine/core';
import CartIcon from './CartIcon'; 

interface CustomButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export default function Button({ children, onClick }: CustomButtonProps) {
  return (
    <MantineButton
      variant="light" 
      color="myColor"  
      onClick={onClick}
      style={{
        width: rem(204),
        height: rem(44),
        borderRadius: rem(8),
        paddingTop: rem(10),
        paddingBottom: rem(10),
        paddingLeft: rem(16),
        paddingRight: rem(16),
      }}
      styles={{
        inner: {
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          height: '100%'
        }
      }}
    >

      <Group gap={10} justify="center" align="center" wrap="nowrap" style={{ width: '100%', height: '100%' }}>
        <Text
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: rem(16),
            lineHeight: rem(24),
            letterSpacing: '0%',
            color: '#3B944E', 
          }}
        >
          {children}
        </Text>

        <CartIcon color="#3B944E" />
      </Group>
    </MantineButton>
  );
}