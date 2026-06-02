import { createContext, useContext } from "react";
import type { Product } from "./Modules/Catalog";

export interface CardItem {
    product: Product;
    quantity: number;
}

export interface CardContextType {
    card: CardItem[];
    addToCard: (product: Product, quantity: number) => void;
    updateQuantity: (productId: number, newQuantity: number) => void;
    totalItems: number;
    totalPrice: number;
}

export const CardContext = createContext<CardContextType | undefined>(undefined);

export function useCard() {
    const context = useContext(CardContext);
    if (!context) {
        throw new Error('useCard используется вне CardProvider');
    }
    return context;
}