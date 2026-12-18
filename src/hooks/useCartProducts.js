import { useQueries } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore.js';

export default function useCartProducts(items = []) {

    const language = useLanguageStore((state) => state.language);
    const getProductDetails = async (id) => {
        const response = await axiosInstance.get(`/Products/${id}`);
        return response.data.response;
    }
    return useQueries({
        queries: items.map((item) => ({
            queryKey: ['ProductDetails', String(item.productId), language],
            queryFn: () => getProductDetails(item.productId),
            staleTime: 1000 * 60 * 5,
        }))
    });
}