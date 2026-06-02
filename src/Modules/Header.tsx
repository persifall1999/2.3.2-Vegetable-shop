import { Group, Text, Box, rem } from '@mantine/core'; 
import CartPopup from '../Components/CartPopup';

export default function Header() { 
  return ( 
    <Box 
      style={{ 
        width: '100%', 
        height: rem(59), 
        backgroundColor: '#ffffff', 
        paddingLeft: rem(20), 
        paddingRight: rem(20), 
        display: 'flex', 
        alignItems: 'center' 
      }} 
    > 
      <Group justify="space-between" align="center" wrap="nowrap" style={{ width: '100%' }}> 
        
        <Group 
          wrap="nowrap" 
          align="center" 
          style={{ 
            width: rem(209), 
            height: rem(33), 
            borderRadius: rem(31), 
            paddingLeft: rem(12), 
            gap: rem(12), 
            opacity: 1, 
            backgroundColor: '#F7F7F7',
            boxSizing: 'border-box'
          }}
        > 
          <Text 
            style={{ 
              color: 'black', 
              fontFamily: 'Inter, sans-serif', 
              fontWeight: 600, 
              fontSize: rem(22), 
              lineHeight: '100%', 
              letterSpacing: '0%', 
              opacity: 0.9 
            }} 
          > 
            Vegetable 
          </Text> 
          
          <Box 
            style={{ 
              width: rem(80), 
              height: rem(33), 
              backgroundColor: '#54b46a', 
              borderRadius: rem(21), 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }} 
          > 
            <Text 
              style={{ 
                color: '#ffffff', 
                fontFamily: 'Inter, sans-serif', 
                fontWeight: 500, 
                fontSize: rem(20), 
                lineHeight: '100%', 
                letterSpacing: '0%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }} 
            > 
              SHOP 
            </Text> 
          </Box> 
        </Group> 

        <CartPopup /> 
      </Group> 
    </Box> 
  ); 
}