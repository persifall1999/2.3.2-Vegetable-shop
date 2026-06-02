import '@mantine/core/styles.css'; 
import { 
  MantineProvider, 
  createTheme, 
  type MantineColorsTuple
} from '@mantine/core';
import CatalogPage from './Pages/CatalogPage';
import { CardProvider } from './CardProvider';
import './App.scss'


const myColor: MantineColorsTuple = [
  '#eafbee',
  '#dbf2e0',
  '#b9e1c2',
  '#94d0a1',
  '#74c186',
  '#60b874',
  '#54b46a',
  '#449e59',
  '#398d4d',
  '#2a7a3f'
];

const theme = createTheme({
  colors: {
    myColor,
  },
  primaryColor: 'myColor',
});

export default function App() {

  return (
    <>
    <MantineProvider theme={theme}>
      <CardProvider>
        <CatalogPage />
        </CardProvider>
    </MantineProvider>
    </>
  )
}

