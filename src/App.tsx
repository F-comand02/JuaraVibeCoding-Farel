/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  UserPlus, 
  ClipboardList, 
  Ruler, 
  History, 
  PlusCircle, 
  Search, 
  Filter, 
  RefreshCcw, 
  CheckCircle2, 
  Clock, 
  Scissors, 
  Activity,
  ChevronRight,
  Bell,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type OrderStatus = 'Belum Dimulai' | 'Pemotongan Bahan' | 'Penjahitan' | 'Fitting' | 'Selesai';

interface Order {
  id: string;
  customerName: string;
  clothingType: string;
  deadline: string;
  status: OrderStatus;
  measurements?: {
    chest?: string;
    sleeve?: string;
    waist?: string;
    length?: string;
  };
  notes?: string;
}

// --- Initial Data ---
const INITIAL_ORDERS: Order[] = [
  {
    id: '1',
    customerName: 'Bapak Budi',
    clothingType: 'Kemeja Formal Pria',
    deadline: '3 hari lagi',
    status: 'Penjahitan',
    measurements: { chest: '100cm', sleeve: '60cm' }
  },
  {
    id: '2',
    customerName: 'Ibu Susi',
    clothingType: 'Ganti Ritsleting & Permak Celana',
    deadline: 'Hari ini',
    status: 'Selesai',
    notes: 'Perbaikan ritsleting depan'
  },
  {
    id: '3',
    customerName: 'Nona Ani',
    clothingType: 'Custom Dress Pesta (Satin)',
    deadline: '1 minggu lagi',
    status: 'Fitting',
    measurements: { chest: '85cm', waist: '65cm', length: '110cm' }
  },
  {
    id: '4',
    customerName: 'Mas Agus',
    clothingType: 'Celana Formal',
    deadline: '5 hari lagi',
    status: 'Pemotongan Bahan'
  },
  {
    id: '5',
    customerName: 'Ibu Ratna',
    clothingType: 'Kebaya Modern',
    deadline: '10 hari lagi',
    status: 'Belum Dimulai'
  }
];

export default function App() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'Semua'>('Semua');
  const [notification, setNotification] = useState<string | null>(null);

  // --- Handlers ---
  const handleUpdateStatus = (id: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id === id) {
        if (newStatus === 'Selesai') {
          showNotification(`Pesanan ${order.customerName} telah selesai pengerjaannya!`);
        } else {
          showNotification(`Status pesanan ${order.customerName} diperbarui ke ${newStatus}.`);
        }
        return { ...order, status: newStatus };
      }
      return order;
    }));
  };

  const handleRefresh = () => {
    setSearchQuery('');
    setStatusFilter('Semua');
    showNotification('Data pesanan telah diperbarui.');
  };

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  // --- Filtered Data ---
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchSearch = order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          order.clothingType.toLowerCase().includes(searchQuery.toLowerCase());
      const matchFilter = statusFilter === 'Semua' || order.status === statusFilter;
      return matchSearch && matchFilter;
    });
  }, [orders, searchQuery, statusFilter]);

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case 'Belum Dimulai': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'Pemotongan Bahan': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Penjahitan': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'Fitting': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Selesai': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default: return 'bg-white';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
      
      {/* Header Section */}
      <header className="h-20 bg-white border-b border-slate-100 px-8 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-indigo-900 tracking-tight">
              SmartTailor<span className="text-indigo-500">.</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">Digital Atelier Management System</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-slate-500">Selamat Datang, <span className="text-slate-800 font-semibold">Master Tailor</span></span>
            <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold shadow-sm">MT</div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-[1440px] mx-auto w-full px-8 py-8 overflow-hidden gap-8">
        
        {/* Quick Action Dashboard */}
        <div className="shrink-0 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Shortcut Tindakan Cepat</h2>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => showNotification("Input Pesanan akan segera hadir!")}
              className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-sm shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2"
              id="btn-primary-input"
            >
              <PlusCircle size={16} />
              + Input Pesanan & Ukuran
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Pelanggan Baru', icon: <UserPlus size={18} />, bgIcon: 'bg-emerald-50 text-emerald-600' },
              { label: 'Pesanan Aktif', icon: <ClipboardList size={18} />, bgIcon: 'bg-blue-50 text-blue-600' },
              { label: 'Ukuran Spesifik', icon: <Ruler size={18} />, bgIcon: 'bg-amber-50 text-amber-600' },
              { label: 'Riwayat Selesai', icon: <History size={18} />, bgIcon: 'bg-slate-50 text-slate-600' }
            ].map((action, idx) => (
              <motion.button
                key={idx}
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50/30 transition-all shadow-sm text-left group"
                id={`quick-action-${idx}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 ${action.bgIcon}`}>
                  {action.icon}
                </div>
                <span className="text-sm font-medium text-slate-700">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Main Workbench Area */}
        <div className="flex-1 flex flex-col p-px overflow-hidden">
          
          {/* Filter & Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:flex-1">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Cari Pelanggan..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all"
                  id="search-input"
                />
              </div>

              <div className="relative w-full sm:w-auto">
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'Semua')}
                  className="w-full sm:w-48 appearance-none px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 outline-none focus:border-indigo-500 transition-all cursor-pointer"
                  id="filter-status"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="Belum Dimulai">Belum Dimulai</option>
                  <option value="Pemotongan Bahan">Pemotongan Bahan</option>
                  <option value="Penjahitan">Penjahitan</option>
                  <option value="Fitting">Fitting</option>
                  <option value="Selesai">Selesai</option>
                </select>
                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" size={14} />
              </div>
            </div>

            <button 
              onClick={handleRefresh}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-indigo-600 border border-indigo-200 rounded-lg bg-white hover:bg-indigo-50 transition-all shrink-0"
              id="btn-refresh"
            >
              <RefreshCcw size={16} /> 
              Refresh
            </button>
          </div>

          {/* Order Table Container */}
          <div className="flex-1 border border-slate-200 rounded-2xl bg-white shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col">
            <div className="overflow-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-slate-50/80 border-b border-slate-100 sticky top-0 z-10 backdrop-blur-sm">
                  <tr className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    <th className="px-6 py-4">ID Pesanan</th>
                    <th className="px-6 py-4">Nama Pelanggan</th>
                    <th className="px-6 py-4">Jenis Pakaian</th>
                    <th className="px-6 py-4">Detail Ukuran</th>
                    <th className="px-6 py-4 text-center">Deadline</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                  {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 font-mono text-xs text-slate-400 uppercase tracking-tight">#{order.id.padStart(4, '0')}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-800">{order.customerName}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-800 font-medium">{order.clothingType}</div>
                        <div className="text-[11px] text-slate-500 font-medium">Batik Tulis - Lengan Panjang</div>
                      </td>
                      <td className="px-6 py-4">
                        {order.measurements ? (
                          <div className="font-mono text-xs text-slate-500 py-1 px-2 bg-slate-50 rounded border border-slate-100 inline-block">
                            {Object.entries(order.measurements).map(([k, v], i, a) => (
                              <span key={k}>{k.charAt(0).toUpperCase()}: {v}{i < a.length - 1 ? ' | ' : ''}</span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-300 italic text-xs">Belum diukur</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase tracking-tighter ${order.deadline.includes('Hari ini') ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                          {order.deadline}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center justify-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm 
                          ${order.status === 'Selesai' ? 'bg-emerald-500 text-white shadow-emerald-200' : 
                            order.status === 'Penjahitan' ? 'bg-indigo-50 text-indigo-600' : 
                            order.status === 'Fitting' ? 'bg-sky-50 text-sky-600' : 'bg-slate-100 text-slate-500'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {order.status !== 'Selesai' ? (
                            <button 
                              onClick={() => handleUpdateStatus(order.id, 'Selesai')}
                              className="px-3 py-1 bg-white border border-emerald-200 text-emerald-600 text-[10px] font-bold rounded uppercase hover:bg-emerald-50 transition-all opacity-0 group-hover:opacity-100"
                            >
                              Panggil
                            </button>
                          ) : (
                            <button className="p-2 text-slate-300 hover:text-indigo-600 transition-colors">
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                          <button className="text-slate-400 hover:text-indigo-600 transition-all p-1 hover:bg-slate-100 rounded">
                            <ChevronRight size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-20 text-center text-slate-300">
                        <div className="flex flex-col items-center gap-3">
                          <Activity size={32} strokeWidth={1} />
                          <p className="text-xs font-bold uppercase tracking-widest">Tidak ada pesanan aktif</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </main>

      {/* Footer Section */}
      <footer className="h-10 bg-white border-t border-slate-100 px-8 flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-widest shrink-0 font-medium">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            System Status: Optimal
          </span>
          <span className="text-slate-200">|</span>
          <span>Version 2.0.4-Atelier</span>
        </div>
        <span>© 2026 SmartTailor Atelier Solutions</span>
      </footer>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-14 right-8 z-50 pointer-events-auto"
          >
            <div className="bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-6 border border-slate-700 min-w-[320px]">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CheckCircle2 size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-white">Pembaruan Berhasil</p>
                <p className="text-[11px] text-slate-400 font-medium">{notification}</p>
              </div>
              <button onClick={() => setNotification(null)} className="text-slate-500 hover:text-white transition-colors p-1">
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
