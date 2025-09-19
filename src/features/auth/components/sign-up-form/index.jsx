import { FormInput } from '../../../../shared/components/forms/form-input';
import { useSignUpMutation } from '../../services/mutations';
import { signUpFormSchemaValidation } from './config';
import { yupResolver } from '@hookform/resolvers/yup';
import { appRoutes } from '../../../../routes';
import { userStorage } from '../../storage';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import omit from 'lodash/omit';
import './style.css';

export function SignUpForm() {
    const { register, formState: { errors }, handleSubmit } = useForm({
        resolver: yupResolver(signUpFormSchemaValidation)
    });
    const { mutateAsync: signUp, isPending } = useSignUpMutation()
    const navigate = useNavigate();

    const onSubmitHandler = handleSubmit(async values => {
        try {
            const response = await signUp(omit(values, ["confirmPassword"]))
            userStorage.set(response.token);
            toast.success('Sign up successfully');
            navigate(appRoutes.home)
        } catch (e) {
            console.log(e);
            toast.error('Failed to sign up');
        }
    })

    return (
        <form className="sign-up-form-container" onSubmit={onSubmitHandler}>
        <p className="sign-up-form-container-header-title">
            Sign up
        </p>
        <FormInput
            placeholder="Add name..."
            errorMessage={errors.name?.message}
            {...register('name')}
        />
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
        <FormInput
            errorMessage={errors.confirmPassword?.message}
            placeholder="Confirm Password..."
            type='password'
            {...register('confirmPassword')}
        />
        <button className="sign-up-form-container-button">{isPending ? 'Loading..' : 'Sign up'}</button>
    </form>
    )
}