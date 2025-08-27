'use client'

import { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const login = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Login')
    console.log('email: ', email)
    console.log('Password: ', password)
    console.log('User logged in correctly !')
  }
  return (
    <form
      onSubmit={e => login(e)}
      className='border border-white rounded-2xl p-12 flex flex-col gap-4 items-center justify-center w-[70%] h-70'
    >
      <h1>Login from aws amplify and cognito</h1>
      <section className='flex flex-col gap-1 justify-center w-full'>
        <label htmlFor='email'>Email:</label>
        <input
          type='email'
          id='email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          className='border border-gray-700 rounded-xl bg-gray-400 focus:outline-none h-8 w-full px-4 text-black font-medium'
        />
      </section>
      <section className='flex flex-col gap-1 justify-center w-full'>
        <label htmlFor='password'>Password:</label>
        <input
          type='password'
          id='password'
          value={password}
          onChange={e => setPassword(e.target.value)}
          className='border border-gray-700 rounded-xl bg-gray-400 focus:outline-none h-8 w-full px-4 text-black font-medium'
        />
      </section>
      <button
        type='submit'
        className='bg-blue-300 py-2 px-8 rounded-2xl text-black hover:font-bold hover:bg-blue-600'
      >
        Login
      </button>
    </form>
  )
}

export default Login
