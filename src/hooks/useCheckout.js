import { useMutation } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstace';
import { useQueryClient } from '@tanstack/react-query';

export default function useCheckout() {

    const queryClient = useQueryClient();
    const checkout = async (paymentMethod) => {
        const response = await authAxiosInstance.post('/Checkouts', { PaymentMethod: paymentMethod });
        return response.data;
    }

    return (
        useMutation({
            mutationFn: checkout,
            onSuccess: (response, paymentMethod) => {
                if (response.success && paymentMethod === 'Cash') {
                    queryClient.invalidateQueries({ queryKey: ['cart'] });
                }
            }
        })
    )
}