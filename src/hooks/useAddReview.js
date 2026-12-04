import React from 'react'
import { useMutation } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstace';
import { useQueryClient } from '@tanstack/react-query';

export default function useAddReview() {

    const queryClient = useQueryClient();
    const addReview = async ({ productId, rating, comment }) => {
        const response = await authAxiosInstance.post(`/Products/${productId}/reviews`, {
            Rating: rating,
            Comment: comment
        });
        return response.data;
    }

    return (
        useMutation({
            mutationFn: addReview,
            onSuccess: (response, variables) => {
                if (response?.success === false) {
                    return;
                }
                queryClient.invalidateQueries({ queryKey: ['ProductDetails', String(variables.productId)] });
            }
        })
    )
}