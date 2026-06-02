import { useState } from 'react';
import { Popover, Button, Text, Box, Stack, Group, rem, ScrollArea } from '@mantine/core';
import { useCard } from '../CardContext';
import Stepper from '../UI components/Stepper';
import Badge from '../UI components/Badge';
import CartIcon from '../UI components/CartIcon';

export default function CartPopup() {
  const [opened, setOpened] = useState(false);
  
  const { card, updateQuantity, totalItems, totalPrice } = useCard();

  const emptyCartImg = '/cart_empty.svg';

  return (
    <Popover 
      opened={opened} 
      onChange={setOpened} 
      width={card.length === 0 ? rem(301) : rem(444)} 
      position="bottom-end"    
      withArrow={false}        
      radius={rem(16)} 
      offset={20}    
      styles={{
        dropdown: {
          backgroundColor: '#FFFFFF',
          border: 'none', 
          boxShadow: '0px 2px 8px 0px #21252914, 0px 1px 2px 0px #2125291A'
        }
      }}
    >
      <Popover.Target>
        <Button 
          variant="filled" 
          color="myColor" 
          data-testid="header-cart-btn"
          onClick={() => setOpened((o) => !o)}
          style={{
            width: totalItems > 0 ? rem(174) : rem(144),          
            height: rem(44),         
            borderRadius: rem(8),    
            paddingTop: rem(10),     
            paddingBottom: rem(10),
            paddingLeft: rem(12),    
            paddingRight: rem(12),
          }}
          styles={{
            inner: {
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%'
            }
          }}
        >
          <Group gap={rem(10)} align="center" justify="center" wrap="nowrap" style={{ width: '100%' }}>
            {totalItems > 0 && (
              <Badge data-testid="cart-badge" textColor="#212529" size={20} fontSize={14}>
                {totalItems}
              </Badge>
            )}

            <Text style={{ 
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,            
              fontSize: rem(16),          
              lineHeight: rem(24),        
              color: '#FFFFFF',
            }}>
              Cart
            </Text>
            
            <CartIcon color="#FFFFFF" />
          </Group>
        </Button>
      </Popover.Target>

      <Popover.Dropdown p={rem(24)}>
        {card.length === 0 ? (
          <Stack 
            align="center" 
            justify="center" 
            style={{ 
              gap: rem(24),
              height: rem(178.71) 
            }}
          >
            <img 
              src={emptyCartImg} 
              alt="Empty Cart" 
              style={{
                width: rem(118),
                height: rem(107),
                objectFit: 'contain'
              }}
            />
            
            <Text style={{ 
              width: rem(137),
              height: rem(48),
              fontSize: rem(16), 
              fontFamily: 'Inter, sans-serif', 
              fontWeight: 400, 
              lineHeight: rem(24),
              letterSpacing: '0%',
              color: '#868E96',
              textAlign: 'center' 
            }}>
              You cart is empty!
            </Text>
          </Stack>
        ) : (
          <Stack style={{ gap: rem(12) }}>
            
            <ScrollArea.Autosize mah={rem(172)} style={{ width: '100%' }} type="hover">
              <Stack style={{ gap: rem(12), paddingRight: rem(8) }}>
                {card.map((item, index) => (
                  <Group 
                    justify="space-between" 
                    key={item.product.id} 
                    wrap="nowrap"
                    align="center"
                    style={{ 
                      width: '100%',     
                      height: rem(80),      
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    <Box style={{ width: rem(60), height: rem(60), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                      />
                    </Box>
                    
                    <Group
                      justify="space-between"
                      wrap="nowrap"
                      align="center"
                      style={{
                        flex: 1,
                        height: '100%',
                        borderBottom: index === card.length - 1 ? 'none' : '1px solid #F1F5F9',
                        paddingBottom: rem(8),
                        marginLeft: rem(16)
                      }}
                    >
                      <Stack style={{ gap: rem(4) }}>
                        <Group style={{ gap: rem(12) }} align="baseline" wrap="nowrap">
                          <Text style={{ fontSize: rem(18), fontWeight: 600, fontFamily: 'Inter, sans-serif', color: '#212529' }}>
                            {item.product.name.split(' - ')[0]}
                          </Text>
                          <Text style={{ fontSize: rem(14), fontWeight: 400, fontFamily: 'Inter, sans-serif', color: '#868E96' }}>
                            1 kg
                          </Text>
                        </Group>
                        <Text style={{ fontSize: rem(20), fontWeight: 600, fontFamily: 'Inter, sans-serif', color: '#212529' }}>
                          $ {item.product.price}
                        </Text>
                      </Stack>

                      <Stepper 
                        value={item.quantity} 
                        onChange={(newQuantity) => updateQuantity(item.product.id, newQuantity)} 
                        min={0}
                      />
                    </Group>
                    
                  </Group>
                ))}
              </Stack>
            </ScrollArea.Autosize>

            <Box style={{ borderTop: '1px solid #E2E8F0', paddingTop: rem(12) }}>
              <Group 
                justify="space-between" 
                align="center" 
                style={{ 
                  width: '100%', 
                  height: rem(36),  
                  gap: rem(12)      
                }}
              >
                <Text style={{ fontSize: rem(16), fontWeight: 600, fontFamily: 'Inter, sans-serif', color: '#000000' }}>
                  Total
                </Text>
                <Text style={{ fontSize: rem(18), fontWeight: 600, fontFamily: 'Inter, sans-serif', color: '#000000' }}>
                  $ {totalPrice}
                </Text>
              </Group>
            </Box>

          </Stack>
        )}
      </Popover.Dropdown>
    </Popover>
  );
}