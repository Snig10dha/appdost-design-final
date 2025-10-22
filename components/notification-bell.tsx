"use client"

import { useState } from "react"
import { Bell, X } from "lucide-react"

interface Notification {
  id: number
  title: string
  message: string
  timestamp: Date
  read: boolean
}

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "New Project",
      message: "Your project has been approved",
      timestamp: new Date(Date.now() - 5 * 60000),
      read: false,
    },
    {
      id: 2,
      title: "Team Update",
      message: "New team member joined",
      timestamp: new Date(Date.now() - 30 * 60000),
      read: false,
    },
    {
      id: 3,
      title: "Deployment",
      message: "Production deployment successful",
      timestamp: new Date(Date.now() - 2 * 3600000),
      read: true,
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="fixed top-20 right-6 z-40">
      {/* Bell button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-full hover:bg-slate-700/50 transition-all"
      >
        <Bell className="w-5 h-5 text-slate-300" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification panel */}
      {isOpen && (
        <div className="absolute top-16 right-0 w-96 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-b border-slate-700/50 p-4 flex items-center justify-between">
            <h3 className="font-semibold text-white">Notifications</h3>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-slate-700/50 rounded-lg transition-all">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Notifications list */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 border-b border-slate-700/30 hover:bg-slate-700/30 transition-all cursor-pointer ${
                    !notif.read ? "bg-slate-700/20" : ""
                  }`}
                  onClick={() => markAsRead(notif.id)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-white text-sm">{notif.title}</h4>
                      <p className="text-slate-400 text-xs mt-1">{notif.message}</p>
                      <p className="text-slate-500 text-xs mt-2">{formatTime(notif.timestamp)}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeNotification(notif.id)
                      }}
                      className="p-1 hover:bg-slate-600/50 rounded transition-all"
                    >
                      <X className="w-3 h-3 text-slate-500" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <p className="text-slate-400 text-sm">No notifications</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-slate-700/50 p-3 text-center">
              <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
                View all notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
