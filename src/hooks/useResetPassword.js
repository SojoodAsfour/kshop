import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { resetPasswordSchema } from '../validations/authSchemas';

export default function useResetPassword() {

    const location = useLocation();
    const email = location.state?.email;
    const [newPassword, setNewPassword] = useState("");
    const [showOTP, setShowOTP] = useState(false);
    const [passwordError, setPasswordError] = useState("");

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(resetPasswordSchema),
        mode: "onBlur"
    });

    const onsubmit = (data) => {
        setPasswordError("");
        setNewPassword(data.newPassword);
        setShowOTP(true);
    };

    const handleBack = (message) => {
        setPasswordError(message || "");
        setShowOTP(false);
    };

    return {
        email,
        newPassword,
        showOTP,
        passwordError,
        register,
        handleSubmit,
        errors,
        onsubmit,
        handleBack
    };
}