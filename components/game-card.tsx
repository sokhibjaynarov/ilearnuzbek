"use client"

import type { LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

interface GameCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  color: string
  iconBg: string
}

export function GameCard({ title, description, icon: Icon, href, color, iconBg }: GameCardProps) {
  return (
    <Link href={href}>
      <Card
        className={`${color} border-0 p-6 hover:scale-105 transition-transform duration-300 cursor-pointer shadow-xl h-full`}
      >
        <div className={`${iconBg} rounded-2xl p-4 w-fit mb-4`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2 text-balance">{title}</h3>
        <p className="text-white/90 text-sm leading-relaxed">{description}</p>
      </Card>
    </Link>
  )
}
