import { FormInput } from '../../../../shared/components/forms/form-input';
import { yupResolver } from '@hookform/resolvers/yup';
import { appRoutes } from '../../../../routes';
import { userStorage } from '../../storage';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import './style.css';
import { loginFormSchemaValidation } from './config';
import { useLoginMutation } from '../../services/mutations';
import omit from 'lodash/omit';

export function LoginForm() {
    const { register, formState: { errors }, handleSubmit } = useForm({
        resolver: yupResolver(loginFormSchemaValidation)
    });
    const { mutateAsync: login, isPending } = useLoginMutation()
    const navigate = useNavigate();

    const onSubmitHandler = handleSubmit(async values => {
        try {
            const response = await login(omit(values, ["confirmPassword"]))
            userStorage.set(response.token);
            toast.success('Login successfully');
            navigate(appRoutes.home)
        } catch (e) {
            console.log(e);
            toast.error('Failed to login');
        }
    })

    return (
        <form className="login-form-container" onSubmit={onSubmitHandler}>
        <p className="login-form-container-header-title">
            Login
        </p>
        <FormInput
            errorMessage={errors.email?.message}
            placeholder="Add email..."
            {...register('email')}
        />
        <FormInput
            errorMessage={errors.password?.message}
            placeholder="Add password..."
            type='password'
            {...register('password')}
        />
        <button className="login-form-container-button">{isPending ? 'Loading..' : 'Login'}</button>
    </form>
    )
}