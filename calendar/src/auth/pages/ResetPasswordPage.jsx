import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../hooks/useAuthStore';
import Swal from 'sweetalert2';
import './login.css';

export const ResetPasswordPage = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const { startResetPassword } = useAuthStore();
    
    const [passwords, setPasswords] = useState({
        newPassword: '',
        confirmPassword: ''
    });

    const onInputChange = ({ target }) => {
        setPasswords({
            ...passwords,
            [target.name]: target.value
        });
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        
        if (passwords.newPassword !== passwords.confirmPassword) {
            Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
            return;
        }

        if (passwords.newPassword.length < 6) {
            Swal.fire('Error', 'La contraseña debe tener mínimo 6 caracteres', 'error');
            return;
        }

        const result = await startResetPassword(token, passwords.newPassword);
        
        if (result.ok) {
            Swal.fire('Éxito', 'Contraseña actualizada correctamente', 'success');
            navigate('/auth/login');
        } else {
            Swal.fire('Error', result.message, 'error');
        }
    };

    return (
        <div className="container login-container">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="login-form-1">
                        <h3>Restablecer Contraseña</h3>
                        <form onSubmit={onSubmit}>
                            <div className="form-group mb-2">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Nueva contraseña"
                                    name="newPassword"
                                    value={passwords.newPassword}
                                    onChange={onInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group mb-2">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Confirmar contraseña"
                                    name="confirmPassword"
                                    value={passwords.confirmPassword}
                                    onChange={onInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group mb-2">
                                <input 
                                    type="submit" 
                                    className="btnSubmit" 
                                    value="Actualizar Contraseña" 
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};