import { cn } from "@/lib/utils";
import { Smile, Meh, Frown, Focus, EyeOff } from "lucide-react";

interface EmotionIndicatorProps {
  emotion: "happy" | "neutral" | "frustrated" | "focused" | "unfocused";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const emotionConfig = {
  happy: {
    icon: Smile,
    label: "Happy",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    borderColor: "border-green-200",
  },
  neutral: {
    icon: Meh,
    label: "Neutral",
    bgColor: "bg-yellow-100",
    textColor: "text-yellow-600",
    borderColor: "border-yellow-200",
  },
  frustrated: {
    icon: Frown,
    label: "Frustrated",
    bgColor: "bg-red-100",
    textColor: "text-red-500",
    borderColor: "border-red-200",
  },
  focused: {
    icon: Focus,
    label: "Focused",
    bgColor: "bg-blue-100",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
  },
  unfocused: {
    icon: EyeOff,
    label: "Unfocused",
    bgColor: "bg-orange-100",
    textColor: "text-orange-600",
    borderColor: "border-orange-200",
  }
};

const sizeStyles = {
  sm: "p-2",
  md: "p-3",
  lg: "p-4",
};

const iconSizes = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

export function EmotionIndicator({
  emotion,
  size = "md",
  showLabel = true,
  className
}: EmotionIndicatorProps) {
  const config = emotionConfig[emotion];
  const Icon = config.icon;

  return (
    <div className={cn(
      "inline-flex items-center gap-2 rounded-xl border",
      config.bgColor,
      config.borderColor,
      sizeStyles[size],
      className
    )}>
      <Icon className={cn(iconSizes[size], config.textColor)} />
      {showLabel && (
        <span className={cn("font-medium text-sm", config.textColor)}>
          {config.label}
        </span>
      )}
    </div>
  );
}
