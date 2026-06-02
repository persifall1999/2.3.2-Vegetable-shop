import { useState, type ReactNode } from "react";
import type { Product } from "./Modules/Catalog";
import { CardContext, type CardItem } from "./CardContext"; 

export const CardProvider = ({ children }: { children: ReactNode }) => {
    const [card, setCard] = useState<CardItem[]>([]);

    const addToCard = (product: Product, quantity: number) => {
        if (quantity <= 0) return;

        setCard(prevCard => {
            const existingIndex = prevCard.findIndex(item => item.product.id === product.id);

            if (existingIndex > -1) {
                const newCard = [...prevCard];
                newCard[existingIndex] = {
                ...newCard[existingIndex],
                quantity: newCard[existingIndex].quantity + quantity // Безопасное сложение без мутации
            };
                return newCard;
            }
            return [...prevCard, { product, quantity }];
        });
    };

    const updateQuantity = (productId: number, newQuantity: number) => {
        if (newQuantity <= 0) {
            setCard(prevCard => prevCard.filter(item => item.product.id !== productId));
        } else {
            setCard(prevCard =>
                prevCard.map(item => (item.product.id === productId ? { ...item, quantity: newQuantity } : item))
            );
        }
    };

    const totalItems = card.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = card.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
        <CardContext.Provider value={{ card, addToCard, updateQuantity, totalItems, totalPrice }}>
            {children}
        </CardContext.Provider>
    );
};