import { Link, useHistory, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { loginUser } from '../store/actions/clientActions';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data) => {
    const success = await dispatch(
      loginUser({
        email: data.email.trim(),
        password: data.password,
        rememberMe: data.rememberMe,
      })
    );

    if (success) {
      if (location.state?.from) {
        history.push(location.state.from);
      } else if (history.length > 1) {
        history.goBack();
      } else {
        history.push('/');
      }
    }
  };

  return (
    <section className="w-full bg-light-gray py-16 px-6 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-md border border-[#ECECEC] shadow-xs p-8 flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <h1 className="text-3xl font-bold text-dark">Login</h1>
          <p className="text-sm text-muted">
            Sign in to your Bandage account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full flex flex-col gap-5"
        >
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-bold text-dark">
              Email *
            </label>
            <input
              id="email"
              type="email"
              placeholder="customer@commerce.com"
              className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
              {...register('email', {
                required: 'Email is required.',
                pattern: {
                  value: EMAIL_REGEX,
                  message: 'Please enter a valid email address.',
                },
              })}
            />
            {errors.email && (
              <span className="text-xs font-semibold text-red-600">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password (sadece zorunlu, ek regex yok) */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-bold text-dark">
              Password *
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
              {...register('password', {
                required: 'Password is required.',
              })}
            />
            {errors.password && (
              <span className="text-xs font-semibold text-red-600">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Remember Me */}
          <label className="flex items-center gap-2.5 text-sm font-medium text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              className="w-4 h-4 accent-primary cursor-pointer"
              {...register('rememberMe')}
            />
            <span>Remember me</span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-1 bg-primary hover:opacity-90 text-white text-sm font-bold py-3.5 px-6 rounded flex items-center justify-center gap-2 transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isSubmitting ? 'Logging in...' : 'Login'}</span>
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-bold text-primary hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
}