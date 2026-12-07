import './MessageNotificationDialog.scss'

import type { ArenaMessage } from '@openforis/arena-core'

import { Carousel } from '../Carousel'

import { MessageNotificationSlide } from './MessageNotificationSlide'

const renderMessage = (message: ArenaMessage) => <MessageNotificationSlide key={message.uuid} message={message} />

type MessageNotificationCarouselProps = {
  messages: ArenaMessage[]
}

export const MessageNotificationCarousel = (props: MessageNotificationCarouselProps) => {
  const { messages } = props
  return <Carousel className="message-notification-carousel" items={messages} renderItem={renderMessage} />
}
