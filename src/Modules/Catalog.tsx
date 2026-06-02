import { Grid, Text, Box, rem } from "@mantine/core"
import ky from "ky"
import { useEffect, useState } from "react"
import ProductCard from "../Components/ProductCard"

export interface Product {
    id: number,
    name: string,
    price: number,
    image: string,
    category: string
}


function ProductCardSkeleton() {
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
          backgroundColor: '#F3F5FA',
          borderRadius: rem(8),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: rem(12),
          boxSizing: 'border-box',
        }}
      >
        <img
          src="/loader.svg"
          alt="Loading..."
          style={{
            width: rem(20),
            height: rem(20),
            objectFit: 'contain'
          }}
        />
      </Box>
    </Box>
  );
}

export default function Catalog() {
    const [products, setProducts] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
      ky.get('https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json')
        .json<Product[]>()
        .then(data => {
            setProducts(data)
            setIsLoading(false)
        })
        .catch(e => {
            console.error('Ошибка загрузки:', e)
            setIsLoading(false)
        })
    }, [])

    return (
        <Box 
          style={{ 
            width: '100%', 
            marginLeft: 'auto', 
            marginRight: 'auto',
            paddingLeft: rem(80),  
            paddingRight: rem(80), 
            boxSizing: 'border-box'
          }}
        >
            <Text 
              style={{
                width: rem(121),
                height: rem(40),
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600, 
                fontSize: rem(32),
                lineHeight: rem(40),
                letterSpacing: '0%',
                color: '#000000',
                marginBottom: rem(40),
                marginTop: rem(50),
                paddingLeft: rem(10),
              }}
            >
              Catalog
            </Text>

            <Grid 
              gap={rem(16)} 
              style={{ 
                width: '100%',
                paddingBottom: '50px'
              }}
            >
                {isLoading
                  ? 
                    Array.from({ length: 8 }).map((_, index) => (
                      <Grid.Col key={`skeleton-${index}`} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                          <ProductCardSkeleton />
                      </Grid.Col>
                    ))
                  : 
                    products.map(product => (
                      <Grid.Col key={product.id} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                          <ProductCard product={product} />
                      </Grid.Col>
                    ))
                }
            </Grid>
        </Box>
    )
}
