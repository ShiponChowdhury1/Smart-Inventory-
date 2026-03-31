import React from 'react'
import { ShoppingCart, Clock, AlertTriangle, DollarSign } from 'lucide-react'
import StatCard from '@/components/shared/StatCard'
import RevenueChart from './RevenueChart'
import ProductSummary from './ProductSummary'
import { formatDateTime } from '@/lib/utils'

export default function DashboardPage({ store }) {
  const { orders, products, activityLog } = store
  const today = new Date().toDateString()

  const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === today)
  const pendingOrders = orders.filter(o => o.status === 'Pending')
  const lowStockItems = products.filter(p => p.stock < p.threshold)
  const todayRevenue = todayOrders.filter(o => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0)

  const recentActivity = activityLog.slice(0, 5)

  const typeColors = {
    order_created: 'bg-accent-blue',
    order_updated: 'bg-accent-purple',
    stock_updated: 'bg-accent-green',
    product_added: 'bg-accent-amber',
    restock_added: 'bg-accent-red',
    general: 'bg-text-muted',
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Orders Today" value={todayOrders.length} icon={ShoppingCart} color="blue" subtitle="Today's orders" />
        <StatCard title="Pending Orders" value={pendingOrders.length} icon={Clock} color="amber" subtitle="Needs attention" />
        <StatCard title="Low Stock Items" value={lowStockItems.length} icon={AlertTriangle} color="red" subtitle="Requires restock" />
        <StatCard title="Revenue Today" value={todayRevenue} icon={DollarSign} color="green" subtitle="Today's revenue" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <RevenueChart orders={orders} />
        </div>
        <div className="lg:col-span-2">
          <ProductSummary products={products} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-base font-syne font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-4">No activity yet</p>
          ) : (
            recentActivity.map((entry) => (
              <div key={entry.id} className="flex items-start gap-3">
                <div className="mt-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${typeColors[entry.type] || typeColors.general}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">{entry.message}</p>
                  <p className="text-xs text-text-muted mt-0.5">{formatDateTime(entry.timestamp)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
