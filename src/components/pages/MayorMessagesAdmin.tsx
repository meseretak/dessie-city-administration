'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Crown, Mail, Phone, MapPin, Tag, Clock, CheckCircle2,
  AlertCircle, Archive, RefreshCw, Send, Eye, X, ChevronDown,
  Users, MessageSquare, Inbox, Star, Filter, Search, Reply
} from 'lucide-react'

type Msg = {
  id: string; fullName: string; email: string; phone?: string;
  kebele?: string; category: string; subject: string; message: string;
  isAnonymous: boolean; status: string; response?: string;
  respondedAt?: string; priority: string; createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  unread:     'bg-blue-100 text-blue-700 border-blue-200',
  read:       'bg-gray-100 text-gray-600 border-gray-200',
  responded:  'bg-green-100 text-green-700 border-green-200',
  archived:   'bg-purple-100 text-purple-600 border-purple-200',
}
const PRIORITY_COLORS: Record<string, string> = {
  normal: 'bg-gray-100 text-gray-500',
  urgent: 'bg-orange-100 text-orange-600',
  vip:    'bg-[#c8a415]/15 text-[#92400e]',
}

export default function MayorMessagesAdmin() {
  const [msgs, setMsgs]           = useState<Msg[]>([])
  const [total, setTotal]         = useState(0)
  const [loading, setLoading]     = useState(true)
  const [selected, setSelected]   = useState<Msg | null>(null)
  const [filterStatus, setStatus] = useState('')
  const [search, setSearch]       = useState('')
  const [reply, setReply]         = useState('')
  const [sending, setSending]     = useState(false)
  const [toast, setToast]         = useState('')

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const fetchMsgs = useCallback(async () => {
    setLoading(true)
    try {
      const qs = filterStatus ? `?status=${filterStatus}` : ''
      const res = await fetch(`/api/mayor-messages${qs}`)
      const data = await res.json()
      if (data.success) { setMsgs(data.data); setTotal(data.total) }
    } catch { /* ignore */ }
    finally { setLoading(false) }
  }, [filterStatus])

  useEffect(() => { fetchMsgs() }, [fetchMsgs])

  const markRead = async (id: string) => {
    await fetch('/api/mayor-messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'read' }),
    })
    fetchMsgs()
  }

  const handleReply = async () => {
    if (!selected || !reply.trim()) return
    setSending(true)
    const res = await fetch('/api/mayor-messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: selected.id, response: reply }),
    })
    const data = await res.json()
    if (data.success) {
      showToast('Reply saved successfully!')
      setReply('')
      setSelected(null)
      fetchMsgs()
    }
    setSending(false)
  }

  const handlePriority = async (id: string, priority: string) => {
    await fetch('/api/mayor-messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, priority }),
    })
    showToast('Priority updated!')
    fetchMsgs()
  }

  const handleArchive = async (id: string) => {
    await fetch('/api/mayor-messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'archived' }),
    })
    showToast('Message archived.')
    setSelected(null)
    fetchMsgs()
  }

  const counts = {
    all:       msgs.length,
    unread:    msgs.filter(m => m.status === 'unread').length,
    responded: msgs.filter(m => m.status === 'responded').length,
    urgent:    msgs.filter(m => m.priority === 'urgent' || m.priority === 'vip').length,
  }

  const filtered = msgs.filter(m => {
    if (!search) return true
    const q = search.toLowerCase()
    return m.fullName.toLowerCase().includes(q) ||
           m.subject.toLowerCase().includes(q) ||
           m.category.toLowerCase().includes(q) ||
           m.kebele?.toLowerCase().includes(q)
  })

  return (
    <div className="min-h-screen bg-[#f8faf8]">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-20 }}
            className="fixed top-4 right-4 z-50 bg-[#0d4a28] text-white px-5 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-gradient-to-r from-[#0d4a28] to-[#1a3a20] text-white px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#c8a415]/20 flex items-center justify-center">
              <Crown className="w-6 h-6 text-[#c8a415]" />
            </div>
            <div>
              <h1 className="text-xl font-black">Mayor's Inbox</h1>
              <p className="text-white/55 text-xs mt-0.5">Messages from citizens of Dessie City</p>
            </div>
          </div>
          <button onClick={fetchMsgs} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total',     value: total,         icon: Inbox,          color: 'bg-white border-gray-200 text-[#1a2744]' },
            { label: 'Unread',    value: counts.unread,  icon: Mail,           color: 'bg-blue-50 border-blue-200 text-blue-700' },
            { label: 'Responded', value: counts.responded,icon: CheckCircle2, color: 'bg-green-50 border-green-200 text-green-700' },
            { label: 'Urgent',    value: counts.urgent,  icon: AlertCircle,    color: 'bg-orange-50 border-orange-200 text-orange-700' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className={`flex items-center gap-3 p-4 rounded-2xl border ${color}`}>
              <Icon className="w-5 h-5 opacity-70 shrink-0" />
              <div>
                <div className="text-2xl font-black">{value}</div>
                <div className="text-xs font-semibold opacity-60 uppercase tracking-wide">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, subject, kebele…"
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/20" />
          </div>
          <div className="relative">
            <select value={filterStatus} onChange={e => setStatus(e.target.value)}
              className="pl-3 pr-8 py-2.5 text-sm border border-gray-200 rounded-xl bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/20">
              <option value="">All Status</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
              <option value="responded">Responded</option>
              <option value="archived">Archived</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Message list */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-400">
            <RefreshCw className="w-6 h-6 animate-spin mr-2" /> Loading messages…
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Inbox className="w-12 h-12 mb-3 opacity-30" />
            <p className="font-semibold">No messages found</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map(msg => (
              <motion.div key={msg.id}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                onClick={() => { setSelected(msg); if (msg.status === 'unread') markRead(msg.id) }}
                className={`bg-white rounded-2xl border p-4 cursor-pointer hover:shadow-md transition-all ${
                  msg.status === 'unread' ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100'
                }`}>
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-xl bg-[#0d4a28]/8 flex items-center justify-center shrink-0 font-black text-[#0d4a28] text-sm">
                    {msg.isAnonymous ? '?' : msg.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className={`font-bold text-sm ${msg.status === 'unread' ? 'text-[#1a2744]' : 'text-gray-700'}`}>
                        {msg.isAnonymous ? 'Anonymous Citizen' : msg.fullName}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[0.6rem] font-bold border ${STATUS_COLORS[msg.status] || ''}`}>
                        {msg.status.toUpperCase()}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[0.6rem] font-semibold ${PRIORITY_COLORS[msg.priority] || ''}`}>
                        {msg.priority.toUpperCase()}
                      </span>
                      {msg.status === 'unread' && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                    </div>
                    <p className={`text-sm truncate ${msg.status === 'unread' ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                      {msg.subject}
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-[0.68rem] text-gray-400">
                      <span className="flex items-center gap-1"><Tag className="w-3 h-3" />{msg.category}</span>
                      {msg.kebele && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{msg.kebele}</span>}
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(msg.createdAt).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })}</span>
                    </div>
                  </div>
                  <Eye className="w-4 h-4 text-gray-300 shrink-0 mt-1" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)} />
            <motion.div
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl flex flex-col overflow-hidden"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}>

              {/* Panel header */}
              <div className="bg-gradient-to-r from-[#0d4a28] to-[#1a3a20] px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-black text-white text-sm">
                  {selected.isAnonymous ? '?' : selected.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-bold text-sm truncate">
                    {selected.isAnonymous ? 'Anonymous Citizen' : selected.fullName}
                  </div>
                  <div className="text-white/50 text-xs">{new Date(selected.createdAt).toLocaleString()}</div>
                </div>
                <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-white/10 text-white/70">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${STATUS_COLORS[selected.status]}`}>{selected.status.toUpperCase()}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${PRIORITY_COLORS[selected.priority]}`}>{selected.priority.toUpperCase()}</span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0d4a28]/8 text-[#0d4a28]">{selected.category}</span>
                </div>

                {/* Contact info */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Mail,  label: 'Email',  value: selected.email },
                    { icon: Phone, label: 'Phone',  value: selected.phone || '—' },
                    { icon: MapPin,label: 'Kebele', value: selected.kebele || '—' },
                    { icon: Users, label: 'Type',   value: selected.isAnonymous ? 'Anonymous' : 'Named' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                      <Icon className="w-4 h-4 text-[#0d4a28]/60 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[0.6rem] text-gray-400 uppercase tracking-wide font-bold">{label}</div>
                        <div className="text-xs font-semibold text-gray-700 truncate">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subject + Message */}
                <div className="bg-[#0d4a28]/5 rounded-2xl p-4 border border-[#0d4a28]/10">
                  <h4 className="font-black text-[#1a2744] text-sm mb-2">{selected.subject}</h4>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>

                {/* Existing response */}
                {selected.response && (
                  <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-bold text-green-700 uppercase tracking-wide">Mayor's Response</span>
                      {selected.respondedAt && (
                        <span className="text-xs text-green-500 ml-auto">{new Date(selected.respondedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                    <p className="text-sm text-green-800 leading-relaxed whitespace-pre-wrap">{selected.response}</p>
                  </div>
                )}

                {/* Priority control */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Set Priority:</span>
                  {['normal','urgent','vip'].map(p => (
                    <button key={p} onClick={() => handlePriority(selected.id, p)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                        selected.priority === p ? 'bg-[#0d4a28] text-white border-[#0d4a28]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#0d4a28]'
                      }`}>
                      {p.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Reply box */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-black text-gray-600 uppercase tracking-widest flex items-center gap-1">
                    <Reply className="w-3.5 h-3.5" /> Write Response
                  </label>
                  <textarea value={reply} onChange={e => setReply(e.target.value)}
                    rows={4} placeholder="Write the Mayor's response to this citizen…"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 resize-none leading-relaxed bg-white" />
                  <div className="flex gap-2">
                    <button onClick={handleReply} disabled={sending || !reply.trim()}
                      className="flex-1 py-2.5 bg-[#0d4a28] text-white text-sm font-bold rounded-xl hover:bg-[#1a6b3c] transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                      {sending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      Save Response
                    </button>
                    <button onClick={() => handleArchive(selected.id)}
                      className="px-4 py-2.5 bg-purple-50 text-purple-600 text-sm font-bold rounded-xl hover:bg-purple-100 transition-colors flex items-center gap-1.5 border border-purple-200">
                      <Archive className="w-4 h-4" /> Archive
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
