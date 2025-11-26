import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Users, Sprout, ShoppingCart, Wallet, ChevronRight, QrCode, ScanLine } from 'lucide-react';

interface DashboardProps {
  stats: {
    totalFarmers: number;
    activeContracts: number;
    totalAcquisitions: number;
    pendingSettlements: number;
  };
  setActiveTab: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, setActiveTab }) => {
  // Mock trend data (would come from props in real app)
  const data = [
    { name: '1月', 收购: 4000, 发放: 240 },
    { name: '2月', 收购: 3000, 发放: 130 },
    { name: '3月', 收购: 2000, 发放: 980 },
    { name: '4月', 收购: 2780, 发放: 390 },
    { name: '5月', 收购: 1890, 发放: 480 },
    { name: '6月', 收购: 2390, 发放: 380 },
  ];

  const QuickAction = ({ icon: Icon, label, color, onClick }: any) => (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl shadow-sm border border-gray-50 active:bg-gray-50 transition-colors"
    >
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 mb-2`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      <span className="text-xs font-medium text-gray-600">{label}</span>
    </button>
  );

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-200">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-emerald-100 text-sm mb-1">今日概览</p>
            <h2 className="text-2xl font-bold">下午好，管理员</h2>
          </div>
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
             <QrCode className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="mt-6 flex gap-8">
           <div>
             <p className="text-emerald-100 text-xs">本月收购 (kg)</p>
             <p className="text-2xl font-bold mt-1">{stats.totalAcquisitions.toLocaleString()}</p>
           </div>
           <div>
             <p className="text-emerald-100 text-xs">待结算 (元)</p>
             <p className="text-2xl font-bold mt-1">¥{stats.pendingSettlements.toLocaleString()}</p>
           </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-3 ml-1">常用功能</h3>
        <div className="grid grid-cols-4 gap-3">
          <QuickAction icon={Users} label="录入农户" color="bg-blue-500" onClick={() => setActiveTab('farmers')} />
          <QuickAction icon={Sprout} label="发放种苗" color="bg-emerald-500" onClick={() => setActiveTab('operations')} />
          <QuickAction icon={ScanLine} label="扫码收购" color="bg-orange-500" onClick={() => setActiveTab('operations')} />
          <QuickAction icon={Wallet} label="结算支付" color="bg-purple-500" onClick={() => setActiveTab('finance')} />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4">
        {/* Chart 1 */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-gray-800">业务趋势</h3>
              <p className="text-xs text-gray-400">近6个月发放与收购对比</p>
            </div>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAcq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                   itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="收购" stroke="#10b981" fillOpacity={1} fill="url(#colorAcq)" strokeWidth={2} />
                <Area type="monotone" dataKey="发放" stroke="#f59e0b" fill="transparent" strokeDasharray="3 3" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats List */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden">
          <div className="p-4 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">数据统计</h3>
            <span className="text-xs text-gray-400">实时更新</span>
          </div>
          <div className="divide-y divide-gray-50">
            <div className="flex items-center justify-between p-4 active:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">总签约农户</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-800">{stats.totalFarmers}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 active:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Sprout className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">进行中合同</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-800">{stats.activeContracts}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;