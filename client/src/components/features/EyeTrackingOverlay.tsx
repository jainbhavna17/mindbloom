import { cn } from "@/lib/utils";

interface EyeTrackingPoint {
  x: number;
  y: number;
  intensity: number;
}

interface EyeTrackingOverlayProps {
  points: EyeTrackingPoint[];
  className?: string;
}

export function EyeTrackingOverlay({ points, className }: EyeTrackingOverlayProps) {
  return (
    <div className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}>
      {/* Heatmap-style gradient overlay */}
      <svg className="w-full h-full">
        <defs>
          <radialGradient id="heatGradient">
            <stop offset="0%" stopColor="hsl(262 83% 58%)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(174 72% 40%)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {points.map((point, index) => (
          <g key={index}>
            {/* Heatmap circle */}
            <circle
              cx={`${point.x}%`}
              cy={`${point.y}%`}
              r={30 * point.intensity}
              fill="url(#heatGradient)"
              className="animate-pulse"
              style={{ animationDelay: `${index * 200}ms` }}
            />
            
            {/* Center dot */}
            <circle
              cx={`${point.x}%`}
              cy={`${point.y}%`}
              r={4}
              fill="hsl(262 83% 58%)"
              className="animate-ping"
              style={{ animationDuration: '2s', animationDelay: `${index * 100}ms` }}
            />
            <circle
              cx={`${point.x}%`}
              cy={`${point.y}%`}
              r={3}
              fill="hsl(0 0% 100%)"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
