import React, { useState } from 'react';
import { Transaction, Budget, UnitType } from '../types';
import { UNITS_DATA } from '../data/seedData';
import { BarChart3, TrendingUp, TrendingDown, PieChart, ArrowUpRight, ArrowDownLeft, Target, AlertCircle, Sparkles } from 'lucide-react';

interface AnalyticsViewProps {
  transactions: Transaction[];
  budgets: Budget[];
  selectedUnitFilter: UnitType | 'all';
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  transactions,
  budgets,
  selectedUnitFilter
}) => {
  const [timeRange, setTimeRange] = useState<'all' | 'this-month' | 'last-3-months'>('this-month');

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  // Filter transactions by unit
  const filteredTrx = transactions.filter(t => selectedUnitFilter === 'all' || t.unit === selectedUnitFilter);

  const totalIn = filteredTrx.filter(t => t.type === 'in').reduce((acc, t) => acc + t.amount, 0);
  const totalOut = filteredTrx.filter(t => t.type === 'out').reduce((acc, t) => acc + t.amount, 0);
  const netBalance = totalIn - totalOut;
  const savingsRate = totalIn > 0 ? ((netBalance / totalIn) * 100).toFixed(1) : '0';

  // Category breakdown for In
  const inByCategory: { [key: string]: number } = {};
  filteredTrx.filter(t => t.type === 'in').forEach(t => {
    inByCategory[t.category] = (inByCategory[t.category] || 0) + t.amount;
  });

  const topInCategories = Object.entries(inByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Category breakdown for Out
  const outByCategory: { [key: string]: number } = {};
  filteredTrx.filter(t => t.type === 'out').forEach(t => {
    outByCategory[t.category] = (outByCategory[t.category] || 0) + t.amount;
  });

  const topOutCategories = Object.entries(outByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Budget comparison analysis
  const filteredBudgets = budgets.filter(b => selectedUnitFilter === 'all' || b.unit === selectedUnitFilter);
  const totalBudgetAllocated = filteredBudgets.reduce((acc, b) => acc + b.allocated, 0);

  // Calculate realized from actual out transactions matching budget category
  const realizedByCategory: { [key: string]: number } = {};
  filteredTrx.filter(t => t.type === 'out').forEach(t => {
    realizedByCategory[t.category] = (realizedByCategory[t.category] || 0) + t.amount;
  });

  const totalBudgetRealized = Object.values(realizedByCategory).reduce((acc, val) => acc + val, 0);
  const budgetUtilization = totalBudgetAllocated > 0 ? ((totalBudgetRealized / totalBudgetAllocated) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-serif flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-emerald-600" />
            <span>Analisa Keuangan & Anggaran Komprehensif</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Analisis mendalam arus kas masuk, kas keluar, efisiensi anggaran, dan rasio kesehatan keuangan</p>
        </div>
        <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setTimeRange('this-month')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${timeRange === 'this-month' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
          >
            Bulan Ini
          </button>
          <button
            onClick={() => setTimeRange('last-3-months')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${timeRange === 'last-3-months' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
          >
            3 Bulan
          </button>
          <button
            onClick={() => setTimeRange('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${timeRange === 'all' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
          >
            Semua Waktu
          </button>
        </div>
      </div>

      {/* Health Score / Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-600"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Kas Masuk</span>
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">
              <ArrowDownLeft className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-400">{formatRupiah(totalIn)}</h3>
          <p className="text-xs text-slate-500 mt-1 flex items-center">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 mr-1" />
            <span>Kontribusi dari {filteredTrx.filter(t => t.type === 'in').length} transaksi</span>
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-600"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Kas Keluar</span>
            <div className="p-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-mono text-rose-600 dark:text-rose-400">{formatRupiah(totalOut)}</h3>
          <p className="text-xs text-slate-500 mt-1 flex items-center">
            <TrendingDown className="w-3.5 h-3.5 text-rose-600 mr-1" />
            <span>Dari {filteredTrx.filter(t => t.type === 'out').length} pengeluaran operasional</span>
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-500"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Rasio Surplus / Tabungan</span>
            <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-mono text-slate-800 dark:text-white">{savingsRate}%</h3>
          <p className="text-xs text-slate-500 mt-1">
            <span>Sisa bersih dari total pemasukan</span>
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-600"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Penyerapan Anggaran (RAB)</span>
            <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-mono text-blue-700 dark:text-blue-400">{budgetUtilization}%</h3>
          <p className="text-xs text-slate-500 mt-1">
            <span>Realisasi dari {formatRupiah(totalBudgetAllocated)} alokasi</span>
          </p>
        </div>
      </div>

      {/* Main Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Kas Masuk Categories */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block"></span>
              <span>Top Kategori Pemasukan (Kas Masuk)</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">Berdasarkan Volume Total</span>
          </div>
          <div className="space-y-3">
            {topInCategories.map(([cat, amount], idx) => {
              const pct = totalIn > 0 ? ((amount / totalIn) * 100).toFixed(1) : '0';
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200">{idx + 1}. {cat}</span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400">{formatRupiah(amount)} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full transition-all duration-500" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
            {topInCategories.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-6">Belum ada data pemasukan.</p>
            )}
          </div>
        </div>

        {/* Top Kas Keluar Categories */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-600 inline-block"></span>
              <span>Top Kategori Pengeluaran (Kas Keluar)</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">Berdasarkan Volume Total</span>
          </div>
          <div className="space-y-3">
            {topOutCategories.map(([cat, amount], idx) => {
              const pct = totalOut > 0 ? ((amount / totalOut) * 100).toFixed(1) : '0';
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200">{idx + 1}. {cat}</span>
                    <span className="font-mono text-rose-600 dark:text-rose-400">{formatRupiah(amount)} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-rose-600 h-full rounded-full transition-all duration-500" style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
            {topOutCategories.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-6">Belum ada data pengeluaran.</p>
            )}
          </div>
        </div>
      </div>

      {/* Budget vs Realization Analysis */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">Analisa Penyerapan Anggaran (RAB) vs Realisasi</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Evaluasi efisiensi anggaran per pos kegiatan lembaga</p>
          </div>
          <span className="text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">
            {filteredBudgets.length} Pos Anggaran Aktif
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBudgets.map((b) => {
            const realized = realizedByCategory[b.category] || 0;
            const pct = b.allocated > 0 ? Math.min(100, Math.round((realized / b.allocated) * 100)) : 0;
            const isOver = realized > b.allocated;
            return (
              <div key={b.id} className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">{b.category}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isOver ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                    {pct}% Terpakai
                  </span>
                </div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">{b.category}</h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Alokasi RAB:</span>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">{formatRupiah(b.allocated)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Realisasi Kas Keluar:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{formatRupiah(realized)}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${isOver ? 'bg-rose-600' : 'bg-blue-600'}`} style={{ width: `${pct}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
