import { useEffect, useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '../api/axios';

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TR_PHONE_REGEX = /^(\+90|0)?5\d{9}$/;
const TAX_NO_REGEX = /^T\d{4}V\d{6}$/;
const IBAN_REGEX = /^(TR\d{24}|[A-Z]{2}\d{2}[A-Z0-9]{11,30})$/;

export default function SignUpPage() {
  const history = useHistory();
  const [roles, setRoles] = useState([]);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role_id: '',
      store: {
        name: '',
        phone: '',
        tax_no: '',
        bank_account: '',
      },
    },
  });

  const passwordValue = watch('password');
  const selectedRoleId = watch('role_id');

  const selectedRole = roles.find(
    (role) => String(role.id) === String(selectedRoleId)
  );
  const isStore = selectedRole?.code === 'store';

  useEffect(() => {
    async function fetchRoles() {
      try {
        const res = await api.get('/roles');
        const fetchedRoles = res.data || [];
        setRoles(fetchedRoles);

        const customerRole = fetchedRoles.find(
          (role) =>
            role.code === 'customer' ||
            role.name?.toLowerCase().includes('customer') ||
            role.name?.toLowerCase().includes('müşteri')
        );

        if (customerRole) {
          setValue('role_id', String(customerRole.id));
        } else if (fetchedRoles.length > 0) {
          setValue('role_id', String(fetchedRoles[0].id));
        }
      } catch (err) {
        console.error('Roles fetch error:', err);
        setSubmitError('Roller yüklenemedi. Lütfen sayfayı yenileyin.');
      } finally {
        setRolesLoading(false);
      }
    }

    fetchRoles();
  }, [setValue]);

  const onSubmit = async (data) => {
    setSubmitError('');

    const payload = {
      name: data.name.trim(),
      email: data.email.trim(),
      password: data.password,
      role_id: Number(data.role_id),
    };

    if (isStore) {
      payload.store = {
        name: data.store.name.trim(),
        phone: data.store.phone.replace(/\s+/g, ''),
        tax_no: data.store.tax_no.trim().toUpperCase(),
        bank_account: data.store.bank_account.replace(/\s+/g, '').toUpperCase(),
      };
    }

    try {
      await api.post('/signup', payload);
      toast.warning(
        'You need to click link in email to activate your account!'
      );

      if (history.length > 1) {
        history.goBack();
      } else {
        history.push('/');
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Sign up failed. Please check your information and try again.';
      setSubmitError(message);
      toast.error(message);
    }
  };

  return (
    <section className="w-full bg-light-gray py-14 px-6 flex justify-center">
      <div className="w-full max-w-lg bg-white rounded-md border border-[#ECECEC] shadow-xs p-8 flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <h1 className="text-3xl font-bold text-dark">Sign Up</h1>
          <p className="text-sm text-muted">
            Create your Bandage account to start shopping or selling.
          </p>
        </div>

        {submitError && (
          <div className="w-full rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {submitError}
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full flex flex-col gap-5"
        >
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-bold text-dark">
              Name *
            </label>
            <input
              id="name"
              type="text"
              placeholder="Full Name"
              className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
              {...register('name', {
                required: 'Name is required.',
                minLength: {
                  value: 3,
                  message: 'Name must be at least 3 characters.',
                },
              })}
            />
            {errors.name && (
              <span className="text-xs font-semibold text-red-600">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-bold text-dark">
              Email *
            </label>
            <input
              id="email"
              type="email"
              placeholder="example@email.com"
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

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-bold text-dark">
              Password *
            </label>
            <input
              id="password"
              type="password"
              placeholder="Min 8 chars (A-Z, a-z, 0-9, symbol)"
              className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
              {...register('password', {
                required: 'Password is required.',
                pattern: {
                  value: PASSWORD_REGEX,
                  message:
                    'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.',
                },
              })}
            />
            {errors.password && (
              <span className="text-xs font-semibold text-red-600">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Password Validation */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="confirmPassword"
              className="text-sm font-bold text-dark"
            >
              Confirm Password *
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
              {...register('confirmPassword', {
                required: 'Please confirm your password.',
                validate: (value) =>
                  value === passwordValue || 'Passwords do not match.',
              })}
            />
            {errors.confirmPassword && (
              <span className="text-xs font-semibold text-red-600">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          {/* Role Selection */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="role_id" className="text-sm font-bold text-dark">
              Role *
            </label>
            <select
              id="role_id"
              disabled={rolesLoading}
              className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary cursor-pointer disabled:opacity-60"
              {...register('role_id', {
                required: 'Role is required.',
              })}
            >
              {rolesLoading ? (
                <option value="">Loading roles...</option>
              ) : (
                roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))
              )}
            </select>
            {errors.role_id && (
              <span className="text-xs font-semibold text-red-600">
                {errors.role_id.message}
              </span>
            )}
          </div>

          {/* Store Fields (Sadece Store seçilince görünür) */}
          {isStore && (
            <div className="flex flex-col gap-4 border-t border-[#ECECEC] pt-5 mt-1">
              <h2 className="text-base font-bold text-dark">
                Store Information
              </h2>

              {/* Store Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="storeName"
                  className="text-sm font-bold text-dark"
                >
                  Store Name *
                </label>
                <input
                  id="storeName"
                  type="text"
                  placeholder="My Store"
                  className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
                  {...register('store.name', {
                    required: 'Store name is required.',
                    minLength: {
                      value: 3,
                      message: 'Store name must be at least 3 characters.',
                    },
                  })}
                />
                {errors.store?.name && (
                  <span className="text-xs font-semibold text-red-600">
                    {errors.store.name.message}
                  </span>
                )}
              </div>

              {/* Store Phone */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="storePhone"
                  className="text-sm font-bold text-dark"
                >
                  Store Phone *
                </label>
                <input
                  id="storePhone"
                  type="tel"
                  placeholder="+905XXXXXXXXX"
                  className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
                  {...register('store.phone', {
                    required: 'Store phone is required.',
                    validate: (value) =>
                      TR_PHONE_REGEX.test(value.replace(/\s+/g, '')) ||
                      'Enter a valid Türkiye phone number (e.g. +905XXXXXXXXX).',
                  })}
                />
                {errors.store?.phone && (
                  <span className="text-xs font-semibold text-red-600">
                    {errors.store.phone.message}
                  </span>
                )}
              </div>

              {/* Store Tax ID */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="storeTaxNo"
                  className="text-sm font-bold text-dark"
                >
                  Store Tax ID *
                </label>
                <input
                  id="storeTaxNo"
                  type="text"
                  placeholder="T1234V123456"
                  className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
                  {...register('store.tax_no', {
                    required: 'Store tax ID is required.',
                    validate: (value) =>
                      TAX_NO_REGEX.test(value.trim().toUpperCase()) ||
                      'Tax ID must match pattern TXXXXVXXXXXX (X = digit).',
                  })}
                />
                {errors.store?.tax_no && (
                  <span className="text-xs font-semibold text-red-600">
                    {errors.store.tax_no.message}
                  </span>
                )}
              </div>

              {/* Store Bank Account (IBAN) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="storeBankAccount"
                  className="text-sm font-bold text-dark"
                >
                  Store Bank Account (IBAN) *
                </label>
                <input
                  id="storeBankAccount"
                  type="text"
                  placeholder="TR000000000000000000000000"
                  className="w-full rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-dark outline-none focus:border-primary"
                  {...register('store.bank_account', {
                    required: 'IBAN is required.',
                    validate: (value) =>
                      IBAN_REGEX.test(
                        value.replace(/\s+/g, '').toUpperCase()
                      ) || 'Please enter a valid IBAN address (e.g. TR + 24 digits).',
                  })}
                />
                {errors.store?.bank_account && (
                  <span className="text-xs font-semibold text-red-600">
                    {errors.store.bank_account.message}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || rolesLoading}
            className="w-full mt-2 bg-primary hover:opacity-90 text-white text-sm font-bold py-3.5 px-6 rounded flex items-center justify-center gap-2 transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isSubmitting ? 'Submitting...' : 'Sign Up'}</span>
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}