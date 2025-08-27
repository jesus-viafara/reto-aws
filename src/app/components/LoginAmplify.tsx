'use client'
import { Authenticator, withAuthenticator } from '@aws-amplify/ui-react'
import { Amplify } from 'aws-amplify'
import '@aws-amplify/ui-react/styles.css'
import awsExport from '../../aws-exports.js'
import React from 'react'

Amplify.configure(awsExport)
const LoginAmplify = () => {
  return (
    <Authenticator>
      {({ signOut }) => (
        <main>
          <header className='bg-gray-50 w-screen h-12 text-black flex items-center justify-end px-4 py-2 absolute top-0 right-0 translate-x-0 translate-y-0'>
            <button
              onClick={signOut}
              className='m-5 text-[0.8rem] py-1 px-3 bg-blue-300 hover:scale-105 hover:bg-blue-800 rounded-xl font-bold hover:text-white'
            >
              Sign Out
            </button>
          </header>
        </main>
      )}
    </Authenticator>
  )
}

export default LoginAmplify
