import React, { useState } from 'react';
import { Farmer, SeedRecord, Acquisition } from '../types';
import { Search, Plus, MapPin, Phone, User, ChevronRight, ArrowLeft, Sprout, ShoppingBag, X, FileText, CreditCard, Camera, Upload, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface FarmerListProps {
  farmers: Farmer[];
  seedRecords: SeedRecord[];
  acquisitionRecords: Acquisition[];
  onAddFarmer: (farmer: Farmer) => void;
  onUpdateFarmer: (id: string, updates: Partial<Farmer>) => void;
}

const FarmerList: React.FC<FarmerListProps> = ({ farmers, seedRecords, acquisitionRecords, onAddFarmer, onUpdateFarmer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'pending'>('all');
  
  const [newFarmer, setNewFarmer] = useState<Partial<Farmer>>({
    name: '',
    phone: '',
    address: '',
    idCard: '',
    bankAccount: '',
    acreage: undefined,
    status: 'active' // Default to active for demo speed, but logic supports pending
  });

  // Filter Logic
  const filteredFarmers = farmers.filter(f => {
    const matchesSearch = f.name.includes(searchTerm) || f.phone.includes(searchTerm);
    if (activeFilter === 'all') return matchesSearch;
    return matchesSearch && f.status === activeFilter;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFarmer.name && newFarmer.phone) {
      onAddFarmer({
        id: Date.now().toString(),
        contractDate: new Date().toISOString().split('T')[0],
        ...newFarmer as Farmer,
        acreage: Number(newFarmer.acreage) || 0
      });
      setShowForm(false);
      setNewFarmer({ name: '', phone: '', address: '', idCard: '', bankAccount: '', acreage: undefined, status: 'active' });
    }
  };

  const FarmerDetail = () => {
    if (!selectedFarmer) return null;

    const farmerSeeds = seedRecords.filter(r => r.farmerId === selectedFarmer.id);
    const farmerAcquisitions = acquisitionRecords.filter(r => r.farmerId === selectedFarmer.id);

    const handleStatusChange = (newStatus: 'active' | 'inactive' | 'pending') => {
      onUpdateFarmer(selectedFarmer.id, { status: newStatus });
      setSelectedFarmer({ ...selectedFarmer, status: newStatus });
    };

    return (
      <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col animate-slide-up">
        {/* Header */}
        <div className="bg-white p-4 flex items-center gap-4 border-b border-gray-100 shadow-sm sticky top-0 z-10">
           <button onClick={() => setSelectedFarmer(null)} className="p-2 hover:bg-gray-50 rounded-full">
             <ArrowLeft className="w-5 h-5 text-gray-600" />
           </button>
           <h3 className="font-bold text-lg text-gray-800">农户档案</h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
           {/* Profile Card */}
           <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <User className="w-8 h-8" />
                </div>
                <div className="flex-1">
                   <div className="flex justify-between items-start">
                     <h2 className="text-xl font-bold text-gray-900">{selectedFarmer.name}</h2>
                     <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                       selectedFarmer.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 
                       selectedFarmer.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'
                     }`}>
                       {selectedFarmer.status === 'active' ? '合作中' : selectedFarmer.status === 'pending' ? '待签约' : '已暂停'}
                     </span>
                   </div>
                   <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                     <Phone className="w-3 h-3" /> {selectedFarmer.phone}
                   </p>
                   <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
                     <MapPin className="w-3 h-3" /> {selectedFarmer.address}
                   </p>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <div className="text-xs text-blue-500 mb-1">种植面积</div>
                  <div className="text-lg font-bold text-blue-700">{selectedFarmer.acreage} <span className="text-xs font-normal">亩</span></div>
                </div>
                <div className="bg-purple-50 p-3 rounded-xl">
                  <div className="text-xs text-purple-500 mb-1">签约日期</div>
                  <div className="text-lg font-bold text-purple-700">{selectedFarmer.contractDate}</div>
                </div>
              </div>
           </div>

           {/* Contract & Identity Info */}
           <h4 className="font-bold text-gray-800 ml-1 mt-6">合同与身份信息</h4>
           <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
              <div className="p-4 border-b border-gray-50 flex items-center gap-3">
                 <CreditCard className="w-5 h-5 text-gray-400" />
                 <div className="flex-1">
                    <p className="text-xs text-gray-400">身份证号</p>
                    <p className="font-mono font-medium text-gray-800">{selectedFarmer.idCard || '未录入'}</p>
                 </div>
              </div>
              <div className="p-4 border-b border-gray-50 flex items-center gap-3">
                 <CreditCard className="w-5 h-5 text-gray-400" />
                 <div className="flex-1">
                    <p className="text-xs text-gray-400">银行卡号 (结算账户)</p>
                    <p className="font-mono font-medium text-gray-800">{selectedFarmer.bankAccount || '未录入'}</p>
                 </div>
              </div>
              <div className="p-4 flex items-center gap-3 active:bg-gray-50 transition-colors">
                 <FileText className="w-5 h-5 text-gray-400" />
                 <div className="flex-1">
                    <p className="font-medium text-emerald-600">查看电子合同附件</p>
                 </div>
                 <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
           </div>

           {/* Actions */}
           <div className="flex gap-3">
             {selectedFarmer.status === 'pending' ? (
                <button 
                  onClick={() => handleStatusChange('active')}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-md shadow-emerald-200 active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" /> 确认签约
                </button>
             ) : selectedFarmer.status === 'active' ? (
                <button 
                  onClick={() => handleStatusChange('inactive')}
                  className="flex-1 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold active:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                   <AlertCircle className="w-5 h-5" /> 暂停合作
                </button>
             ) : (
                <button 
                  onClick={() => handleStatusChange('active')}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                   <RefreshCw className="w-5 h-5" /> 恢复合作
                </button>
             )}
           </div>

           {/* Business History */}
           <h4 className="font-bold text-gray-800 ml-1 mt-4">业务往来记录</h4>
           <div className="space-y-4 relative pl-4 border-l-2 border-gray-200 ml-2 pb-10">
              {[...farmerSeeds, ...farmerAcquisitions]
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((record: any) => (
                  <div key={record.id} className="relative mb-6">
                     <div className={`absolute -left-[21px] top-0 w-3 h-3 rounded-full border-2 border-white ring-2 ${
                       record.seedType ? 'bg-emerald-500 ring-emerald-100' : 'bg-orange-500 ring-orange-100'
                     }`}></div>
                     <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-50">
                        <div className="flex justify-between items-center mb-1">
                           <span className="text-xs text-gray-400">{record.date}</span>
                           <span className={`text-xs font-bold px-1.5 rounded ${
                             record.seedType ? 'text-emerald-600 bg-emerald-50' : 'text-orange-600 bg-orange-50'
                           }`}>
                             {record.seedType ? '领种' : '交售'}
                           </span>
                        </div>
                        <div className="font-bold text-gray-800">
                          {record.seedType || record.productType}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          数量: {record.quantity}kg
                          {record.totalAmount && ` • 金额: ¥${record.totalAmount}`}
                        </div>
                     </div>
                  </div>
                ))
              }
              {farmerSeeds.length === 0 && farmerAcquisitions.length === 0 && (
                <div className="text-gray-400 text-sm py-4">暂无业务记录</div>
              )}
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Search & Add Header */}
      <div className="sticky top-0 bg-slate-50 z-20 pt-2 pb-1 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text"
              placeholder="搜姓名/手机号"
              className="w-full pl-9 pr-4 py-2.5 rounded-full border-none shadow-sm text-sm focus:ring-2 focus:ring-emerald-500 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md shadow-emerald-200 active:scale-95 transition-transform"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Filters */}
        <div className="bg-white p-1 rounded-xl shadow-sm flex">
          {[
            { id: 'all', label: '全部' },
            { id: 'active', label: '合作中' },
            { id: 'pending', label: '待审核' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeFilter === tab.id 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-white z-[60] animate-slide-up flex flex-col">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
             <button onClick={() => setShowForm(false)} className="text-gray-500">取消</button>
             <h3 className="font-bold text-lg">新农户签约</h3>
             <button onClick={handleSubmit} className="text-emerald-600 font-bold">保存</button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 bg-gray-50 space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-gray-800 border-l-4 border-emerald-500 pl-2">基本信息</h4>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 ml-1">姓名</label>
                <input required placeholder="输入姓名" className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" value={newFarmer.name} onChange={e => setNewFarmer({...newFarmer, name: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 ml-1">联系电话</label>
                <input required type="tel" placeholder="输入11位手机号" className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" value={newFarmer.phone} onChange={e => setNewFarmer({...newFarmer, phone: e.target.value})} />
              </div>
              <div className="flex gap-4">
                <div className="space-y-1 flex-1">
                  <label className="text-xs font-medium text-gray-500 ml-1">地址</label>
                  <input placeholder="村组信息" className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" value={newFarmer.address} onChange={e => setNewFarmer({...newFarmer, address: e.target.value})} />
                </div>
                <div className="space-y-1 w-1/3">
                  <label className="text-xs font-medium text-gray-500 ml-1">面积(亩)</label>
                  <input type="number" placeholder="0" className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" value={newFarmer.acreage || ''} onChange={e => setNewFarmer({...newFarmer, acreage: Number(e.target.value)})} />
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-gray-800 border-l-4 border-blue-500 pl-2">身份与合同信息</h4>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 ml-1">身份证号</label>
                <input placeholder="18位身份证号码" className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={newFarmer.idCard} onChange={e => setNewFarmer({...newFarmer, idCard: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 ml-1">银行卡号 (结算)</label>
                <input placeholder="请输入银行卡号" className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={newFarmer.bankAccount} onChange={e => setNewFarmer({...newFarmer, bankAccount: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                 <button type="button" className="h-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 active:bg-gray-100">
                    <Camera className="w-6 h-6 mb-1" />
                    <span className="text-xs">拍摄身份证</span>
                 </button>
                 <button type="button" className="h-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 active:bg-gray-100">
                    <Upload className="w-6 h-6 mb-1" />
                    <span className="text-xs">上传合同页</span>
                 </button>
              </div>
            </div>

            <div className="text-xs text-gray-400 px-2 pb-4">
               * 确认保存后，该农户将进入系统管理。如需审核，请在状态中选择“待审核”。
            </div>
          </div>
        </div>
      )}

      {/* List */}
      <div className="space-y-3 pb-20">
        {filteredFarmers.map(farmer => (
          <div 
            key={farmer.id} 
            onClick={() => setSelectedFarmer(farmer)}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 active:scale-[0.98] transition-transform relative overflow-hidden"
          >
            {/* Status Stripe */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${
              farmer.status === 'active' ? 'bg-emerald-500' : 
              farmer.status === 'pending' ? 'bg-orange-400' : 'bg-gray-300'
            }`}></div>

            <div className="flex items-start gap-4 pl-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800 text-lg truncate">{farmer.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                    farmer.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                    farmer.status === 'pending' ? 'bg-orange-50 text-orange-600 border-orange-100' : 
                    'bg-gray-50 text-gray-500 border-gray-100'
                  }`}>
                    {farmer.status === 'active' ? '合作中' : farmer.status === 'pending' ? '待签约' : '暂停'}
                  </span>
                </div>
                
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Phone className="w-3.5 h-3.5" />
                    {farmer.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="truncate">{farmer.address}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-50 flex justify-between items-center pl-2">
               <div className="text-xs text-gray-400">签约: {farmer.contractDate}</div>
               <div className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                 {farmer.acreage} 亩
                 <ChevronRight className="w-4 h-4" />
               </div>
            </div>
          </div>
        ))}
        {filteredFarmers.length === 0 && (
          <div className="text-center py-10 text-gray-400">
             <p>没有找到相关农户</p>
          </div>
        )}
      </div>

      <FarmerDetail />
    </div>
  );
};

export default FarmerList;