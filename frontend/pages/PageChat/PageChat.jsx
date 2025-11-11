import { useRef, useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { useChatsStore } from '../../store/chats'
import { useMessagesStore } from '../../store/messages'
import { useAsyncData, useInterval } from '../../hooks'
import { messagesBus } from '../../features/messages/messages.bus'

import Button from '../../components/ui/Button'
import AvatarCard from '../../components/ui/AvatarCard'
import Header from '../../components/layout/Header'
import Container from '../../components/layout/Container'
import MessagesList from '../../features/messages/MessagesList'
import MessagesForm from '../../features/messages/MessagesForm'
import ArrowLeftOutline from '../../assets/arrow_left_outline.svg?react'

export default function PageChat() {
  const { id }  = useParams()

  const getChat = useChatsStore((state) => state.getChat)
  const chat = getChat(id)

  if (!chat) {
    return <Navigate to="/chats" />
  }

  const container = useRef(null)
  const getMessagesList = useMessagesStore((state) => state.getMessagesList)

  const { execute: executeGetMessagesList } = useAsyncData(() => getMessagesList(id), [id])
  useInterval(executeGetMessagesList, 5000, true)

  const scrollToBottom = () => {
    if (container.current) {
      container.current.scrollTop = container.current.scrollHeight
    }
  }

  const onMessageCreate = (payload) => {
    if (payload.chatID === id) {
      scrollToBottom()
    }
  }

  useEffect(() => {
    requestAnimationFrame(scrollToBottom)
    messagesBus.on('message:create', onMessageCreate)
    return () => messagesBus.off('message:create', onMessageCreate)
  }, [])

  return (
    <>
      <Header>
        <Button
          tag={Link}
          to="/chats"
          width={40}
          height={40}
          rounded={true}
          style={{
            marginRight: '8px',
          }}
        >
          <ArrowLeftOutline />
        </Button>
        <AvatarCard
          avatar={chat.avatar}
          title={chat.title}
          subtitle={'был(а) недавно'}
        />
      </Header>
      <Container
        ref={container}
        transparent={true}
      >
        <MessagesList
          chatID={id}
        />
      </Container>
      <MessagesForm
        chatID={id}
      />
    </>
  )
}
