import {
  BarChart3, Bell, Boxes, BookOpen, Building2, CalendarClock, FileText, Handshake, Layers, Lock, MapPinned, Megaphone, MessageCircle,
  PieChart, Receipt, Repeat, Shield, Smartphone, Palette, Upload, User, Wallet, Clock, ScrollText,
  type LucideIcon,
} from 'lucide-react'

/** One icon per item of messages.megaMenu.groups, in the same order. */
export const MEGA_MENU_ICONS: LucideIcon[][] = [
  [Boxes, MapPinned, Upload],
  [FileText, Layers, Repeat, Wallet],
  [CalendarClock, Receipt, BookOpen, Bell],
  [PieChart, Handshake, BarChart3, ScrollText],
  [Megaphone, MessageCircle, Clock],
  [FileText, User],
  [Shield, Palette, Smartphone, Lock],
]
export const MEGA_MENU_GROUP_ICON = Building2
