
import { useDispatch, useSelector } from 'react-redux';
import { calendarApi } from '../api';
import { onChecking, onLogin, onLogout, clearErrorMessage } from '../store';


export const useAuthStore = () => {


    const { status, user, errorMessage } = useSelector(state => state.auth);
    const dispatch = useDispatch();

    const startLogin = async ({ email, password }) => {

        dispatch(onChecking());

        try {
            const { data } = await calendarApi.post('/auth', { email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());
            dispatch(onLogin({ name: data.name, uid: data.uid }));

            //  console.log(resp);

        } catch (error) {
            console.log(error);
            dispatch(onLogout('Credenciales incorrectas'));
            setTimeout(() => {
                dispatch(clearErrorMessage());
            }, 10);

        }


        console.log({ email, password });
    }

    const startForgotPassword = async (email) => {
        try {
            const resp = await calendarApi.post('/auth/forgot-password', { email });
            return { ok: true, message: 'Correo de recuperación enviado' };
        } catch (error) {
            return { ok: false, message: error.response?.data?.message || 'Error al enviar correo' };
        }
    }

    const startResetPassword = async (token, newPassword) => {
        try {
            const resp = await calendarApi.post('/auth/reset-password', { token, newPassword });
            return { ok: true, message: resp.data.msg };
        } catch (error) {
            return { ok: false, message: error.response?.data?.msg || 'Error al actualizar contraseña' };
        }
    }


    return {
        // Propiedades
        status,
        user,
        errorMessage,

        // Metodos
        startLogin,
        startForgotPassword,
        startResetPassword,
        // startRegister: () => {},
        // checkAuthToken: () => {},
        // startLogout: () => {},
    }



}