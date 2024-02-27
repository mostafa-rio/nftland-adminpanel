import { FormEvent, useState } from 'react';
import { callLoginApi } from '../../api/auth.api';

export function LoginForm() {
  const [data, setData] = useState({ username: '', password: '' });

  const handleChangeInput = (e: FormEvent<HTMLInputElement>) => {
    setData({ ...data, [e.currentTarget.name]: e.currentTarget.value });
  };

  const handleLogin = async () => {
    const result = await callLoginApi(data.username, data.password);
    localStorage.setItem('token', result.access_token);
    console.log(result);
  };
  return (
    <div className='bg-gray-100 flex h-screen items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='bg-white shadow-md rounded-md p-8'>
          <h2 className='mt-6 text-center text-3xl font-bold tracking-tight text-gray-900'>ورود به حساب کاربری</h2>

          <form className='space-y-6 mt-4'>
            <div className='mt-1'>
              <label htmlFor='username' className='block text-sm font-medium text-gray-700'>
                نام کاربری (شماره همراه)
              </label>
              <input
                onChange={handleChangeInput}
                name='username'
                type='username'
                dir='ltr'
                required
                className='px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm'
              />
            </div>

            <div className='mt-1'>
              <label htmlFor='password' className='block text-sm font-medium text-gray-700'>
                پسورد
              </label>
              <input
                onChange={handleChangeInput}
                name='password'
                type='password'
                dir='ltr'
                required
                className='px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm'
              />
            </div>

            <div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleLogin();
                }}
                className='flex w-full justify-center rounded-md border border-transparent bg-sky-400 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2'
              >
                ورود
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
