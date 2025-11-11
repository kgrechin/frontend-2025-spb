import { lazy, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import { useUsersStore } from './store/users'
import { useAsyncData } from './hooks'
import { globalBus } from './utils/bus'

const PageAuth = lazy(() => import('./pages/PageAuth'))
const PageChats = lazy(() => import('./pages/PageChats'))
const PageChat = lazy(() => import('./pages/PageChat'))

globalBus.on('fetch:start', ({ url }) => console.log('fetch:start ', url))
globalBus.on('fetch:finish', ({ url}) => console.log('fetch:finish ', url))
globalBus.on('fetch:error', ({ url }) => console.error('fetch:error ', url))

export default function App() {
  const authUser = useUsersStore((state) => state.authUser)
  const currentUser = useUsersStore((state) => state.currentUser)
  const { loading, execute: executeAuthUser } = useAsyncData(authUser)

  useEffect(() => {
    executeAuthUser()
  }, [])

  if (loading) {
    return <></>
  }

  return (
    <>
      {
        currentUser
          ? (
            <Routes>
              <Route path="/chats" element={<PageChats />} />
              <Route path="/chat/:id" element={<PageChat />} />
              <Route path="*" element={<Navigate to="/chats" replace />} />
            </Routes>
          )
          : (
            <Routes>
              <Route path="/auth" element={<PageAuth />} />
              <Route path="*" element={<Navigate to="/auth" replace />} />
            </Routes>
          )
      }
    </>
  )
}
