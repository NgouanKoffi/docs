"use client"

import * as React from "react"
import { cn } from "../../lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"
import { MessageLoading } from "./message-loading"

function ChatBubble({
  variant = "received",
  layout = "default",
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2 mb-4",
        variant === "sent" && "flex-row-reverse justify-start",
        variant === "received" && "justify-start",
        className,
      )}
    >
      {children}
    </div>
  )
}

function ChatBubbleMessage({
  variant = "received",
  isLoading,
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "rounded-lg p-3",
        variant === "sent" ? "bg-primary text-primary-foreground text-right" : "bg-muted text-left",
        className
      )}
    >
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <MessageLoading />
        </div>
      ) : (
        children
      )}
    </div>
  )
}

function ChatBubbleAvatar({
  src,
  fallback = "AI",
  className,
}) {
  return (
    <Avatar className={cn("h-8 w-8", className)}>
      {src && <AvatarImage src={src} />}
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  )
}

function ChatBubbleAction({
  icon,
  onClick,
  className,
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("h-6 w-6", className)}
      onClick={onClick}
    >
      {icon}
    </Button>
  )
}

function ChatBubbleActionWrapper({
  className,
  children,
}) {
  return (
    <div className={cn("flex items-center gap-1 mt-2", className)}>
      {children}
    </div>
  )
}

export {
  ChatBubble,
  ChatBubbleMessage,
  ChatBubbleAvatar,
  ChatBubbleAction,
  ChatBubbleActionWrapper
}