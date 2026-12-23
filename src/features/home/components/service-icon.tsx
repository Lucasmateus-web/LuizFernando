import {
  ArrowUpFromLine,
  ClipboardCheck,
  FireExtinguisher,
  Flame,
  HeartPulse,
  LifeBuoy,
  ScanSearch,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/shared/lib/utils"
import type { ServiceIcon as ServiceIconName } from "../data/services"

const icons: Record<ServiceIconName, LucideIcon> = {
  flame: Flame,
  extinguisher: FireExtinguisher,
  scan: ScanSearch,
  altitude: ArrowUpFromLine,
  pulse: HeartPulse,
  shield: ShieldCheck,
  lifebuoy: LifeBuoy,
  plan: ClipboardCheck,
}

/** One Lucide glyph per training line (stroke 1.75). Each has its own small motion in motion.css. */
export function ServiceIcon({
  name,
  size = 20,
  className,
}: {
  name: ServiceIconName
  size?: number
  className?: string
}) {
  const Icon = icons[name]
  return (
    <span className={cn("svc-icon", `svc-icon--${name}`, className)} aria-hidden="true">
      <Icon size={size} strokeWidth={1.75} />
    </span>
  )
}
