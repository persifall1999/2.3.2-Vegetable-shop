import { Text, ActionIcon, rem, Group } from '@mantine/core';
import Badge from '../UI components/Badge';

interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number; 
}

export default function Stepper({ value, onChange, min = 1 }: StepperProps) {
  return (
    <Group gap={0} wrap="nowrap" align="center" style={{ userSelect: 'none' }}>
      
      <ActionIcon 
        variant="filled" 
        color="gray.2" 
        onClick={() => onChange(Math.max(min, value - 1))} 
        style={{
          width: rem(28),
          height: rem(28),
          borderRadius: rem(8), 
          color: '#212529',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0
        }}
      >
        <Text style={{ fontSize: rem(24), fontWeight: 600, lineHeight: 1, marginTop: rem(-5) }}>–</Text>
      </ActionIcon>

      <Badge textColor="#212529" size={30} fontSize={16}>
        {value}
      </Badge>

      <ActionIcon 
        variant="filled" 
        color="gray.2" 
        onClick={() => onChange(value + 1)}
        style={{
          width: rem(28),
          height: rem(28),
          borderRadius: rem(8),
          color: '#212529',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0
        }}
      >
        <Text style={{ 
          fontSize: rem(24), 
          fontWeight: 600, 
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          marginTop: rem(-5)
        }}>
          +
        </Text>
      </ActionIcon>

    </Group>
  );
}