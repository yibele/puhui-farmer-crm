import React, { useState } from 'react';
import { HashRouter } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import FarmerList from './components/FarmerList';
import Operations from './components/Operations';
import SettlementView from './components/Settlement';
import AIAssistant from './components/AIAssistant';
import { Farmer, SeedRecord, PlantingGuidance, Acquisition, Settlement, InventoryItem } from './types';
import { Sprout, Lock, User, ArrowRight } from 'lucide-react';

// --- MOCK INITIAL DATA ---
const INITIAL_FARMERS: Farmer[] = [
  { 
    id: '1', 
    name: '张三', 
    phone: '13800138000', 
    idCard: '510100197001011234',
    bankAccount: '6222021001122334455',
    address: '幸福村3组', 
    acreage: 15.5, 
    contractDate: '2023-01-15', 
    status: 'active' 
  },
  { 
    id: '2', 
    name: '李四', 
    phone: '13900139000', 
    idCard: '510100198205056789',
    bankAccount: '6222021001122334466',
    address: '幸福村5组', 
    acreage: 8.2, 
    contractDate: '2023-02-10', 
    status: 'active' 
  },
  { 
    id: '3', 
    name: '王五', 
    phone: '13700137000', 
    idCard: '510100197809091122',
    address: '向阳村1组', 
    acreage: 20.0, 
    contractDate: '2023-03-05', 
    status: 'active' 
  },
  { 
    id: '4', 
    name: '赵六', 
    phone: '13600136000', 
    address: '向阳村2组', 
    acreage: 5.0, 
    contractDate: '2023-03-12', 
    status: 'pending' 
  },
];

const INITIAL_SEEDS: SeedRecord[] = [
  { id: '101', farmerId: '1', farmerName: '张三', seedType: '优质稻谷A', quantity: 50, date: '2023-04-01', distributor: 'admin' },
  { id: '102', farmerId: '2', farmerName: '李四', seedType: '玉米B号', quantity: 20, date: '2023-04-02', distributor: 'admin' },
];

const INITIAL_GUIDANCE: PlantingGuidance[] = [
  { id: '201', farmerId: '1', farmerName: '张三', guidanceType: 'fertilizer', notes: '建议每亩施用尿素20kg，注意避开雨天。', date: '2023-05-15', technician: 'admin' },
  { id: '202', farmerId: '3', farmerName: '王五', guidanceType: 'pesticide', notes: '发现早期稻飞虱，建议喷洒吡虫啉。', date: '2023-06-20', technician: 'admin' },
];

const INITIAL_ACQUISITIONS: Acquisition[] = [
  { id: '301', farmerId: '1', farmerName: '张三', productType: '成熟稻谷', quantity: 5000, pricePerKg: 2.4, totalAmount: 12000, date: '2023-10-20', status: 'settled' },
  { id: '302', farmerId: '2', farmerName: '李四', productType: '干玉米', quantity: 3000, pricePerKg: 2.2, totalAmount: 6600, date: '2023-10-25', status: 'pending' },
];

const INITIAL_SETTLEMENTS: Settlement[] = [
  { id: '401', farmerId: '1', farmerName: '张三', totalAcquisitionAmount: 12000, deductions: 500, finalPayment: 11500, status: 'paid', date: '2023-11-01', relatedAcquisitionIds: ['301'] },
  { id: '402', farmerId: '2', farmerName: '李四', totalAcquisitionAmount: 6600, deductions: 200, finalPayment: 6400, status: 'unpaid', date: '2023-11-05', relatedAcquisitionIds: ['302'] },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: '501', name: '优质稻谷A (种子)', category: 'seed', quantity: 450, unit: 'kg', location: '1号库 A区' },
  { id: '502', name: '玉米B号 (种子)', category: 'seed', quantity: 1180, unit: 'kg', location: '1号库 B区' },
  { id: '503', name: '复合肥', category: 'fertilizer', quantity: 300, unit: '袋', location: '2号库' },
  { id: '504', name: '收购稻谷 (成品)', category: 'crop', quantity: 15000, unit: 'kg', location: '3号粮仓' },
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Centralized State
  const [farmers, setFarmers] = useState<Farmer[]>(INITIAL_FARMERS);
  const [seedRecords, setSeedRecords] = useState<SeedRecord[]>(INITIAL_SEEDS);
  const [guidanceRecords, setGuidanceRecords] = useState<PlantingGuidance[]>(INITIAL_GUIDANCE);
  const [acquisitions, setAcquisitions] = useState<Acquisition[]>(INITIAL_ACQUISITIONS);
  const [settlements, setSettlements] = useState<Settlement[]>(INITIAL_SETTLEMENTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('dashboard');
  };

  // --- Handlers ---

  const handleAddFarmer = (farmer: Farmer) => {
    setFarmers(prev => [...prev, farmer]);
  };

  const handleUpdateFarmer = (id: string, updates: Partial<Farmer>) => {
    setFarmers(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const handleAddSeedRecord = (record: SeedRecord) => {
    setSeedRecords(prev => [record, ...prev]);
    // Optionally decrease inventory logic here
  };

  const handleAddGuidance = (record: PlantingGuidance) => {
    setGuidanceRecords(prev => [record, ...prev]);
  };

  const handleAddAcquisition = (record: Acquisition) => {
    setAcquisitions(prev => [record, ...prev]);
    // Automatically create a pending settlement or update inventory logic could go here
    // For now, we just add the acquisition record
  };

  const handleUpdateSettlement = (id: string, updates: Partial<Settlement>) => {
    setSettlements(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  if (!isLoggedIn) {
    return (
      <div className="h-full bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-[-10%] right-[-20%] w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-[-10%] left-[-20%] w-80 h-80 bg-teal-200 rounded-full blur-3xl opacity-30"></div>
        
        <div className="w-full max-w-sm z-10">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-200 rotate-3">
              <Sprout className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">普惠农户 CRM</h1>
            <p className="text-gray-400 mt-2 text-sm font-medium">智慧农业 · 数据驱动 · 便捷管理</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 space-y-2">
              <div className="flex items-center px-4 py-2">
                <User className="text-emerald-500 w-5 h-5 mr-3" />
                <input 
                  type="text" 
                  defaultValue="admin"
                  placeholder="账号"
                  className="flex-1 outline-none text-gray-700 placeholder-gray-300 h-10 bg-transparent"
                />
              </div>
              <div className="h-[1px] bg-gray-100 mx-4"></div>
              <div className="flex items-center px-4 py-2">
                <Lock className="text-emerald-500 w-5 h-5 mr-3" />
                <input 
                  type="password" 
                  defaultValue="123456"
                  placeholder="密码"
                  className="flex-1 outline-none text-gray-700 placeholder-gray-300 h-10 bg-transparent"
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-gray-500 px-2">
               <label className="flex items-center gap-2">
                 <input type="checkbox" className="rounded text-emerald-500 focus:ring-emerald-500" />
                 <span>自动登录</span>
               </label>
               <span>忘记密码？</span>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 active:scale-95 flex items-center justify-center gap-2 mt-4"
            >
              登录系统 <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          
          <p className="text-center text-xs text-gray-300 mt-12">
            Ver 2.0.1 (Mobile) © Puhui Tech
          </p>
        </div>
      </div>
    );
  }

  // Live Stats
  const stats = {
    totalFarmers: farmers.length,
    activeContracts: farmers.filter(f => f.status === 'active').length,
    totalAcquisitions: acquisitions.reduce((acc, curr) => acc + curr.quantity, 0),
    pendingSettlements: settlements.filter(s => s.status === 'unpaid').reduce((acc, curr) => acc + curr.finalPayment, 0)
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} setActiveTab={setActiveTab} />;
      case 'farmers':
        return (
          <FarmerList 
            farmers={farmers} 
            onAddFarmer={handleAddFarmer} 
            onUpdateFarmer={handleUpdateFarmer}
            seedRecords={seedRecords} 
            acquisitionRecords={acquisitions} 
          />
        );
      case 'operations':
        return (
          <Operations 
            farmers={farmers}
            seedRecords={seedRecords}
            guidanceRecords={guidanceRecords}
            acquisitions={acquisitions}
            inventory={inventory}
            onAddSeed={handleAddSeedRecord}
            onAddGuidance={handleAddGuidance}
            onAddAcquisition={handleAddAcquisition}
          />
        );
      case 'finance':
        return <SettlementView settlements={settlements} onUpdateSettlement={handleUpdateSettlement} />;
      case 'ai':
        return <AIAssistant farmers={farmers} />;
      default:
        return <Dashboard stats={stats} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <HashRouter>
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
        userRole="STAFF"
      >
        {renderContent()}
      </Layout>
    </HashRouter>
  );
};

export default App;