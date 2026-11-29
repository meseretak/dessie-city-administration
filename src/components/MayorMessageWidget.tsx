'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquarePlus, X, Crown, Send, Loader2, CheckCircle2,
  User, Mail, Phone, MapPin, Tag, FileText, Eye, EyeOff, ChevronDown
} from 'lucide-react'

const CATEGORIES = [
  'General Inquiry',
  'City Services Complaint',
  'Infrastructure Issue',
  'Public Safety',
  'Business & Investment',
  'Education',
  'Health Services',
  'Youth & Employment',
  'Environmental Issue',
  'Appreciation / Recognition',
  'Policy Suggestion',
  'Other',
]

const KEBELES = [
  'Kebele 01', 'Kebele 02', 'Kebele 03', 'Kebele 04',
  'Kebele 05', 'Kebele 06', 'Kebele 07', 'Kebele 08',
  'Kebele 09', 'Kebele 10', 'Kebele 11', 'Kebele 12',
  'Outside Dessie',
]

type Step = 'form' | 'success'

export default function MayorMessageWidget() {
  const [open, setOpen]           = useState(false)
  const [step, setStep]           = useState<Step>('form')
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')
  const [isAnon, setIsAnon]       = useState(false)
  const [submittedId, setSubmittedId] = useState('')

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', kebele: '',
    category: '', subject: '', message: '',
  })

  const set = (k: keyof typeof form, v: string) =>
    setForm(p => ({ ...p, [k]: v }))

  const reset = () => {
    setForm({ fullName: '', email: '', phone: '', kebele: '', category: '', subject: '', message: '' })
    setStep('form')
    setError('')
    setIsAnon(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!isAnon && !form.fullName.trim()) { setError('Please enter your full name.'); return }
    if (!form.email.trim() || !form.email.includes('@')) { setError('Please enter a valid email address.'); return }
    if (!form.subject.trim()) { setError('Please enter a subject.'); return }
    if (form.message.trim().length < 10) { setError('Message must be at least 10 characters.'); return }

    setLoading(true)
    try {
      const res = await fetch('/api/mayor-messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, isAnonymous: isAnon }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmittedId(data.id)
        setStep('success')
      } else {
        setError(data.error || 'Something went wrong.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* ── Floating trigger button ── */}
      <motion.button
        onClick={() => { setOpen(true); reset() }}
        className="fixed bottom-24 right-6 z-40 group flex items-center gap-2 bg-[#0d4a28] hover:bg-[#1a6b3c] text-white pl-3 pr-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:shadow-[#0d4a28]/40 hover:scale-105"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.4 }}
        aria-label="Message the Mayor"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#0d4a28] animate-ping opacity-20 group-hover:opacity-0" />
        <Crown className="w-4 h-4 text-[#c8a415] shrink-0 relative z-10" />
        <span className="text-sm font-bold tracking-wide relative z-10 hidden sm:inline">Message the Mayor</span>
        <MessageSquarePlus className="w-4 h-4 relative z-10 sm:hidden" />
      </motion.button>

      {/* ── Modal overlay ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Modal panel */}
            <motion.div
              className="fixed inset-x-4 bottom-0 sm:inset-auto sm:right-6 sm:bottom-6 sm:w-[520px] z-50 max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#0d4a28] to-[#1a3a20] px-6 py-5 flex items-center gap-4 shrink-0">
                <div className="relative">
                  <img src="/mayor-photo.png" alt="Mayor Dubale Abrare"
                    className="w-12 h-12 rounded-xl object-cover object-top border-2 border-[#c8a415]/50" />
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Crown className="w-3.5 h-3.5 text-[#c8a415]" />
                    <span className="text-[#c8a415] text-[0.65rem] font-black uppercase tracking-widest">Direct Message</span>
                  </div>
                  <h3 className="text-white font-black text-base leading-tight">Dubale Abrare</h3>
                  <p className="text-white/55 text-xs">ዱባለ አብራር · Mayor of Dessie City</p>
                </div>
                <button onClick={() => setOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-colors shrink-0">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="bg-white flex-1 overflow-y-auto">
                <AnimatePresence mode="wait">

                  {/* ── SUCCESS ── */}
                  {step === 'success' && (
                    <motion.div key="success"
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center gap-5 p-10 text-center min-h-[320px]">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>
                        <span className="absolute -top-1 -right-1 text-2xl">🎉</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-[#1a2744] mb-2">Message Delivered!</h4>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                          Your message has been sent directly to the Mayor's office.
                          The administration will review it and respond shortly.
                        </p>
                        <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0d4a28]/8 rounded-full">
                          <span className="text-[0.65rem] font-bold text-[#0d4a28] uppercase tracking-widest">Reference ID:</span>
                          <span className="text-[0.65rem] font-mono text-[#0d4a28]">{submittedId.slice(0, 8).toUpperCase()}</span>
                        </div>
                      </div>
                      <div className="flex gap-3 w-full max-w-xs">
                        <button onClick={() => { reset() }}
                          className="flex-1 py-2.5 rounded-xl border border-[#0d4a28]/20 text-[#0d4a28] text-sm font-semibold hover:bg-[#0d4a28]/5 transition-colors">
                          Send Another
                        </button>
                        <button onClick={() => { setOpen(false); reset() }}
                          className="flex-1 py-2.5 rounded-xl bg-[#0d4a28] text-white text-sm font-bold hover:bg-[#1a6b3c] transition-colors">
                          Done
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ── FORM ── */}
                  {step === 'form' && (
                    <motion.form key="form" onSubmit={handleSubmit}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="p-6 flex flex-col gap-4">

                      {/* Notice banner */}
                      <div className="flex items-start gap-3 p-3.5 bg-[#fffbeb] border border-[#c8a415]/30 rounded-xl">
                        <Crown className="w-4 h-4 text-[#c8a415] shrink-0 mt-0.5" />
                        <p className="text-xs text-[#92400e] leading-relaxed">
                          Your message goes directly to the Mayor's Office. All messages are reviewed by the administration. Serious concerns are prioritised.
                        </p>
                      </div>

                      {/* Anonymous toggle */}
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center gap-2">
                          {isAnon ? <EyeOff className="w-4 h-4 text-gray-500" /> : <Eye className="w-4 h-4 text-gray-500" />}
                          <span className="text-sm font-semibold text-gray-700">Send Anonymously</span>
                        </div>
                        <button type="button" onClick={() => setIsAnon(p => !p)}
                          className={`relative w-11 h-6 rounded-full transition-colors ${isAnon ? 'bg-[#0d4a28]' : 'bg-gray-300'}`}>
                          <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${isAnon ? 'left-5' : 'left-0.5'}`} />
                        </button>
                      </div>

                      {/* Name + Email */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className={`flex flex-col gap-1 ${isAnon ? 'opacity-40 pointer-events-none' : ''}`}>
                          <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                            <User className="w-3 h-3" /> Full Name {!isAnon && <span className="text-red-500">*</span>}
                          </label>
                          <input value={form.fullName} onChange={e => set('fullName', e.target.value)}
                            placeholder="Your full name"
                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 focus:border-[#0d4a28] bg-white placeholder:text-gray-300" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                            <Mail className="w-3 h-3" /> Email <span className="text-red-500">*</span>
                          </label>
                          <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
                            placeholder="your@email.com"
                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 focus:border-[#0d4a28] bg-white placeholder:text-gray-300" />
                        </div>
                      </div>

                      {/* Phone + Kebele */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                            <Phone className="w-3 h-3" /> Phone
                          </label>
                          <input value={form.phone} onChange={e => set('phone', e.target.value)}
                            placeholder="+251 9XX XXX XXX"
                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 focus:border-[#0d4a28] bg-white placeholder:text-gray-300" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> Kebele
                          </label>
                          <div className="relative">
                            <select value={form.kebele} onChange={e => set('kebele', e.target.value)}
                              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 focus:border-[#0d4a28] bg-white appearance-none pr-8">
                              <option value="">Select kebele</option>
                              {KEBELES.map(k => <option key={k} value={k}>{k}</option>)}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Category */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                          <Tag className="w-3 h-3" /> Category
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {CATEGORIES.map(cat => (
                            <button key={cat} type="button" onClick={() => set('category', cat)}
                              className={`px-2.5 py-1 rounded-full text-[0.68rem] font-semibold border transition-all ${
                                form.category === cat
                                  ? 'bg-[#0d4a28] text-white border-[#0d4a28]'
                                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#0d4a28]/40'
                              }`}>
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                          <FileText className="w-3 h-3" /> Subject <span className="text-red-500">*</span>
                        </label>
                        <input value={form.subject} onChange={e => set('subject', e.target.value)}
                          placeholder="Brief subject of your message"
                          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 focus:border-[#0d4a28] bg-white placeholder:text-gray-300" />
                      </div>

                      {/* Message */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center justify-between">
                          <span className="flex items-center gap-1"><MessageSquarePlus className="w-3 h-3" /> Message <span className="text-red-500">*</span></span>
                          <span className="text-gray-400 normal-case">{form.message.length}/3000</span>
                        </label>
                        <textarea value={form.message} onChange={e => set('message', e.target.value)}
                          rows={4} maxLength={3000}
                          placeholder="Write your message to Mayor Dubale Abrare. Be specific and clear — the more detail you provide, the better the response will be."
                          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0d4a28]/30 focus:border-[#0d4a28] bg-white placeholder:text-gray-300 resize-none leading-relaxed" />
                      </div>

                      {/* Error */}
                      {error && (
                        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                          <X className="w-4 h-4 text-red-500 shrink-0" />
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      )}

                      {/* Submit */}
                      <button type="submit" disabled={loading}
                        className="w-full py-3.5 rounded-xl bg-[#0d4a28] hover:bg-[#1a6b3c] text-white font-black text-sm tracking-wide flex items-center justify-center gap-2 transition-all disabled:opacity-60 shadow-lg shadow-[#0d4a28]/20 hover:shadow-xl hover:-translate-y-0.5">
                        {loading
                          ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending to Mayor's Office…</>
                          : <><Send className="w-4 h-4" /> Send Message to Mayor</>
                        }
                      </button>

                      <p className="text-center text-[0.65rem] text-gray-400">
                        Your message is treated confidentially by the Mayor's administration team.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
