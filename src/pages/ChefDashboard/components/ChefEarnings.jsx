import React from 'react';
import { Wallet, TrendingUp, Download, Calendar, ArrowUpRight, DollarSign, PieChart, ShieldCheck } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';

const ChefEarnings = () => {
  const transactions = [
    { id: 1, type: "Booking Payout", client: "Sarah Johnson", date: "May 20, 2026", status: "Completed", amount: "+$765.00" },
    { id: 2, type: "Booking Payout", client: "Michael Chen", date: "May 18, 2026", status: "Processing", amount: "+$1,080.00" },
    { id: 3, type: "Refund Deduction", client: "Cancelled Event", date: "May 15, 2026", status: "Completed", amount: "-$120.00" },
  ];

  return (
    <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-serif text-primary-900 italic">Earnings & Analytics</h1>
          <p className="text-gray-500 font-medium">Track your financial performance and withdrawal status.</p>
        </div>
        <Button className="bg-primary-900 text-white hover:bg-black rounded-full px-8 py-6 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl">
          <Download size={16} /> Export Financial Report
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-10 bg-primary-900 text-white border-none rounded-[40px] shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col gap-10">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <span className="text-accent text-xs font-black uppercase tracking-widest">Available Balance</span>
                <h2 className="text-5xl font-bold">$3,420.50</h2>
              </div>
              <div className="w-16 h-16 rounded-[24px] bg-white/10 flex items-center justify-center backdrop-blur-md">
                <Wallet size={32} className="text-accent" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-6 border-t border-white/10">
              <div className="flex flex-col gap-1">
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Next Payout</span>
                <span className="text-xl font-bold">May 24, 2026</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">This Month</span>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold">$1,240</span>
                  <div className="flex items-center gap-1 text-green-400 text-[10px] font-bold">
                    <TrendingUp size={10} /> +12%
                  </div>
                </div>
              </div>
              <div className="hidden md:flex flex-col gap-1">
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Account Tier</span>
                <span className="text-xl font-bold text-accent">Elena Elite</span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1 bg-accent hover:bg-accent/90 text-primary-900 rounded-full py-5 text-[10px] font-black uppercase tracking-widest">Request Instant Payout</Button>
              <Button variant="outline" className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-full py-5 text-[10px] font-black uppercase tracking-widest">Manage Payout Method</Button>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />
        </Card>

        <Card className="p-8 border-gray-100 bg-white rounded-[40px] flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-primary-900 uppercase tracking-widest">Monthly Goal</h4>
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest">72% Reached</span>
          </div>
          <div className="flex flex-col gap-4 py-4">
            <div className="h-4 w-full bg-gray-50 rounded-full overflow-hidden">
              <div className="h-full bg-accent animate-in slide-in-from-left duration-1000" style={{ width: '72%' }} />
            </div>
            <p className="text-xs text-gray-500 font-medium">You need <strong>$1,580</strong> more to reach your May target of $5,000.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-[24px] flex flex-col gap-4">
            <div className="flex items-center gap-3 text-primary-900">
              <ShieldCheck size={20} />
              <span className="text-xs font-bold">Secure Billing Account</span>
            </div>
            <p className="text-[10px] text-gray-400 font-medium leading-relaxed">Your account is fully verified. We use industrial-grade encryption to protect your financial data.</p>
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-6">
        <h3 className="text-xl font-bold text-primary-900 font-serif italic">Transaction History</h3>
        <div className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-50">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Transaction</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Date</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-primary-900">{t.type}</span>
                      <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">{t.client}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs font-bold text-gray-600">{t.date}</td>
                  <td className="px-8 py-6">
                    <Badge variant={t.status === 'Completed' ? 'success' : 'warning'} className="text-[8px] font-black uppercase px-2 py-0.5 tracking-widest border-none">
                      {t.status}
                    </Badge>
                  </td>
                  <td className={`px-8 py-6 text-right font-bold ${t.amount.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
                    {t.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ChefEarnings;
