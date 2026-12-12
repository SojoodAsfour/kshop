import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";

export const useProducts = (params, enabled = true)=>{

    const language = useLanguageStore((state) => state.language);
    const getProducts = async ()=>{
        const response = await axiosInstance.get('/Products', {
            params: params
        });
        return response.data.response;
    }
    return useQuery({
        queryKey: ['Products', language, params],
        queryFn: getProducts,
        select: (data) => params ? data : data.data,
        enabled: enabled,
        staleTime: 1000 * 60 * 5,
    });
}