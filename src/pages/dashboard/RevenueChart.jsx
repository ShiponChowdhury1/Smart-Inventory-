import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Rectangle } from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl">
        <p className="text-xs text-text-muted mb-1">{label}</p>
        <p className="text-sm font-semibold text-accent-blue">${payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function RevenueChart({ orders }) {
  const [activeBars, setActiveBars] = useState([])
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const now = new Date()

  const data = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (6 - i))
    const dayName = days[d.getDay()]
    const dayOrders = orders.filter(o => {
      if (o.status === 'Cancelled') return false
      const od = new Date(o.createdAt)
      return od.toDateString() === d.toDateString()
    })
    const revenue = dayOrders.reduce((sum, o) => sum + o.total, 0)
    return { day: dayName, revenue }
  })

  const toggleBar = (index) => {
    setActiveBars(prev => (
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    ))
  }

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-base font-syne font-semibold text-text-primary">Revenue Last 7 Days</h3>
      <p className="text-xs text-text-muted mb-4">Click each bar to highlight it.</p>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D3748" vertical={false} />
            <XAxis dataKey="day" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.08)' }} />
            <Bar
              dataKey="revenue"
              onClick={(barData, index, event) => {
                console.log('clicked on', barData, index, event)
              }}
              shape={(props) => (
                <Rectangle
                  {...props}
                  radius={[6, 6, 0, 0]}
                  fill={activeBars.includes(props.index) ? '#34D399' : '#3B82F6'}
                  className="cursor-pointer"
                  onClick={() => toggleBar(props.index)}
                />
              )}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
