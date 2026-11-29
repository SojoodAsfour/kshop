import { useQuery } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstace';

export default function useProfile() {

    const getProfile = async () => {
        const response = await authAxiosInstance.get('/Profile');
        return response.data;
    }

    return (
        useQuery({
            queryKey: ['profile'],
            queryFn: getProfile
        })
    )
}