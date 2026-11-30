import { useMutation } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstace';

export default function useChangePassword() {

    const changePassword = async (data) => {
        const response = await authAxiosInstance.patch('/Profile/change-password', {
            CurrentPassword: data.currentPassword,
            NewPassword: data.newPassword,
            ConfirmNewPassword: data.confirmNewPassword
        });
        return response.data;
    }

    return (
        useMutation({
            mutationFn: changePassword
        })
    )
}