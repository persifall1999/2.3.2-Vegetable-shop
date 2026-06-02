import { ActionIcon, Text, rem } from '@mantine/core';

interface BadgeProps {
  children: React.ReactNode;
  textColor?: string;
  size?: number;              
  fontSize?: number;          
}

export default function Badge({ 
  children, 
  textColor = '#212529',
  size = 20,
  fontSize = 14
}: BadgeProps) {
  const pixelSize = rem(size); 

  return (
    <ActionIcon
      
      variant="default" 
      style={{
        width: pixelSize, 
        height: pixelSize,
        minWidth: pixelSize,
        minHeight: pixelSize,
        borderRadius: '50%',              
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        cursor: 'default',
        border: 'none', 
      }}
    >
      <Text
        style={{
          color: textColor,               
          fontFamily: 'Inter, sans-serif',
          fontSize: rem(fontSize),
          fontWeight: 600,
          lineHeight: '100%',
          textAlign: 'center'
        }}
      >
        {children}
      </Text>
    </ActionIcon>
  );
}