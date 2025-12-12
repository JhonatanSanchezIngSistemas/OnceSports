import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import CartContext from './CartContext';

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const { user } = useAuth();

    const fetchCart = useCallback(async () => {
        if (!user) return;
        try {
            const response = await api.get('/api/carrito');
            setCart(response.data.items || []);
            setTotal(response.data.total || 0);
        } catch (error) {
            // Silently handle 403 (admin users may not have carts)
            if (error.response?.status === 403 || error.response?.status === 404) {
                setCart([]);
                setTotal(0);
            } else {
                console.error("Error fetching cart", error);
            }
        }
    }, [user]);

    useEffect(() => {
        if (!user) {
            setCart([]);
            setTotal(0);
        } else {
            fetchCart();
        }
    }, [user, fetchCart]);

    const addToCart = async (productoId, cantidad = 1) => {
        if (!user) return { success: false, message: "Debe iniciar sesión" };
        try {
            await api.post('/api/carrito/agregar', { productoId, cantidad });
            await fetchCart();
            return { success: true, message: "Producto agregado" };
        } catch (error) {
            console.error("Error adding to cart", error);
            return { success: false, message: "Error al agregar producto" };
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            await api.delete(`/api/carrito/${itemId}`);
            await fetchCart();
        } catch (error) {
            console.error("Error removing item", error);
        }
    };

    const updateQuantity = async (itemId, action) => {
        try {
            if (action === 'increment') {
                await api.post('/api/carrito/incrementar', { itemId });
            } else {
                await api.post('/api/carrito/decrementar', { itemId });
            }
            await fetchCart();
        } catch (error) {
            console.error("Error updating quantity", error);
        }
    };

    const clearCart = async () => {
        try {
            await api.delete('/api/carrito');
            await fetchCart();
        } catch (error) {
            console.error("Error clearing cart", error);
        }
    };

    const checkout = async (paymentData) => {
        try {
            const response = await api.post('/api/pedidos/checkout', paymentData);
            await fetchCart();
            return { success: true, data: response.data };
        } catch (error) {
            console.error("Error creating order", error);
            return { success: false, message: error.response?.data || "Error al procesar el pedido" };
        }
    };

    return (
        <CartContext.Provider value={{ cart, total, addToCart, removeFromCart, updateQuantity, clearCart, checkout }}>
            {children}
        </CartContext.Provider>
    );
};
