import { cn } from "../../lib/utils";

const defaultTheme = {
  background: "bg-background/50",
  border: "border border-foreground/10",
  textColor: "text-foreground/90",
  avatarSize: "w-7 h-7 sm:w-8 sm:h-8",
};

export function ChatPreview({
  messages = defaultMessages,
  channel = defaultChannel,
  className,
  gradientBackground = false,
  variation = "default",
  removeShadow = true,
  theme = defaultTheme,
}) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[400px]",
        variation === "compact" && "max-w-[300px]",
        variation === "expanded" && "max-w-[500px]",
        className
      )}
    >
      {gradientBackground && (
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-purple-500/20 rounded-2xl blur-2xl opacity-75" />
      )}

      <div
        className={cn(
          "relative rounded-2xl overflow-hidden backdrop-blur-xl flex flex-col",
          !removeShadow && "shadow-2xl",
          theme.border,
          theme.background
        )}
      >
        <div className="border-b px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex items-center gap-2">
            <span className="font-medium text-[13px] sm:text-sm">
              #{channel.name}
            </span>
            <span className="text-muted-foreground">|</span>
            <span className="text-muted-foreground truncate flex-1 text-[13px] sm:text-sm">
              {channel.description}
            </span>
          </div>
        </div>

        <div className="p-2.5 pt-0 sm:p-4 sm:pt-0 flex flex-col justify-end relative h-[calc(64px*2+16px)] sm:h-[calc(52px*2+24px)]">
          <div className="flex flex-col justify-end gap-2 sm:gap-3 overflow-hidden">
            {messages.slice(0, 2).map((message, index) => (
              <div
                key={index}
                className="flex items-start gap-2 sm:gap-3"
              >
                <div
                  className={cn(
                    "rounded-full flex-shrink-0 relative overflow-hidden",
                    theme.avatarSize,
                    !message.avatar &&
                      (message.avatarBackground ?? "bg-gray-500/30")
                  )}
                >
                  {message.avatar && (
                    <img
                      src={message.avatar}
                      alt={`${message.username}'s avatar`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "font-medium text-[13px] sm:text-sm",
                        message.color ?? "text-foreground"
                      )}
                    >
                      {message.username}
                    </span>
                    <span className="text-muted-foreground shrink-0 text-[11px] sm:text-xs">
                      now
                    </span>
                  </div>
                  <p className={cn(theme.textColor, "text-[13px] sm:text-sm")}>
                    {message.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const defaultChannel = {
  name: "mongodb-queries",
  description: "AI-powered MongoDB query assistance",
};

const defaultMessages = [
  {
    avatarBackground: "bg-blue-500/30",
    username: "User",
    content: "How can I optimize this find query?",
    color: "text-blue-400",
  },
  {
    avatarBackground: "bg-green-500/30",
    username: "Assistant",
    content: "Try adding an index on the field you're querying",
    color: "text-green-400",
  },
];