import { useAuth } from '../../utils'
import { useChatsStore } from '../../store/chats'
import { useInterval, useAsyncData } from '../../hooks'

import Button from '../../components/ui/Button'
import Header from '../../components/layout/Header'
import Container from '../../components/layout/Container'
import ChatsList from '../../features/chats/ChatsList/ChatsList'
import ArrowRightSquareOutline from '../../assets/arrow_right_square_outline.svg?react'

export default function PageChats() {
  const getChatsList = useChatsStore((state) => state.getChatsList)
  const { execute: executeGetChatsList } = useAsyncData(getChatsList)

  useInterval(executeGetChatsList, 5000, true)

  const onLogout = () => {
    useAuth().logout()
  }

  return (
    <>
      <Header>
        <Button
          width={40}
          height={40}
          rounded={true}
          onClick={onLogout}
        >
          <ArrowRightSquareOutline />
        </Button>
      </Header>
      <Container>
        <ChatsList />
      </Container>
    </>
  )
}
