import React from 'react'
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';
import { useLanguageStore } from '../store/languageStore.js';

export const useCategories = (params, enabled = true) => {
    const language = useLanguageStore((state) => state.language);
    const getCategories = async () => {
        if (params) {
            const response = await axiosInstance.get('/Categories', {
                params: params
            });

            return response.data.response;
        }
        let page = 1;
        let categories = [];
        let totalCount = 0;
        do {
            const response = await axiosInstance.get('/Categories', {
                params: {
                    page: page,
                    limit: 10
                }
            });
            const result = response.data.response;
            categories = [...categories, ...result.data];
            totalCount = result.totalCount;
            page++;
            if (result.data.length === 0) {
                break;
            }

        } while (categories.length < totalCount);
        return categories;
    }
    return useQuery({
        queryKey: ['Categories', language, params],
        queryFn: getCategories,
        enabled: enabled,
        staleTime: 1000 * 60 * 5,
    });
}