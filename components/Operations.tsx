import React, { useState } from 'react';
import { Farmer, SeedRecord, PlantingGuidance, Acquisition, InventoryItem } from '../types';
import { Leaf, Sprout, ShoppingBag, Package, ChevronRight, Plus, MapPin, X, Check, Search, Camera } from 'lucide-react';

interface OperationsProps {
  farmers: Farmer[];
  seedRecords: SeedRecord[];
  guidanceRecords: PlantingGuidance[];
  acquisitions: Acquisition[];
  inventory: InventoryItem[];
  onAddSeed: (record: SeedRecord) => void;
  onAddGuidance: (record: PlantingGuidance) => void;
  onAddAcquisition: (record: Acquisition) => void;
}

const Operations: React.FC<OperationsProps> = ({ 
  farmers, seedRecords, guidanceRecords, acquisitions, inventory,
  onAddSeed, onAddGuidance, onAddAcquisition 
}) => {
  const [activeSegment, setActiveSegment] = useState<'seeds' | 'guide' | 'buy' | 'stock'>('seeds');
  
  // Form States
  const [showForm, setShowForm] = useState<'seed' | 'guide' | 'buy' | null>(null);
  const [selectedFarmerId, setSelectedFarmerId] = useState('');
  const [searchFarmer, setSearchFarmer] = useState('');
  const [showFarmerSelect, setShowFarmerSelect] = useState(false);
  
  // Specific Form Data
  const [formData, setFormData] = useState<any>({});
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const getSelectedFarmerName = () => {
    return farmers.find(f => f.id === selectedFarmerId)?.name || '点击选择农户';
  };

  const resetForm = () => {
    setFormData({});
    setSelectedFarmerId('');
    setShowForm(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFarmerId) return;
    
    const farmer = farmers.find(f => f.id === selectedFarmerId);
    if (!farmer) return;

    if (showForm === 'seed') {
      onAddSeed({
        id: Date.now().toString(),
        farmerId: farmer.id,
        farmerName: farmer.name,
        seedType: formData.seedType || '优质稻谷A',
        quantity: Number(formData.quantity),
        date: new Date().toISOString().split('T')[0],
        distributor: '当前用户'
      });
      showToast('种苗发放登记成功！');
    } else if (showForm === 'guide') {
      onAddGuidance({
        id: Date.now().toString(),
        farmerId: farmer.id,
        farmerName: farmer.name,
        guidanceType: formData.guidanceType || 'technical',
        notes: formData.notes,
        date: new Date().toISOString().split('T')[0],
        technician: '当前用户'
      });
      showToast('种植指导记录成功！');
    } else if (showForm === 'buy') {
      onAddAcquisition({
        id: Date.now().toString(),
        farmerId: farmer.id,
        farmerName: farmer.name,
        productType: formData.productType || '稻谷',
        quantity: Number(formData.quantity),
        pricePerKg: Number(formData.pricePerKg),
        totalAmount: Number(formData.quantity) * Number(formData.pricePerKg),
        date: new Date().toISOString().split('T')[0],
        status: 'pending'
      });
      showToast('收购信息录入成功！');
    }

    resetForm();
  };

  // --- Render Sub-Components ---

  const FarmerSelectModal = () => (
    <div className="fixed inset-0 bg-black/50 z-[60] flex flex-col justify-end animate-fade-in">
      <div className="bg-white rounded-t-3xl h-[80vh] flex flex-col animate-slide-up">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-lg">选择农户</h3>
          <button onClick={() => setShowFarmerSelect(false)} className="p-2 bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 bg-gray-50">
          <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
             <input 
               autoFocus
               placeholder="搜索姓名或手机号" 
               className="w-full pl-9 p-3 rounded-xl border-none focus:ring-2 focus:ring-emerald-500"
               value={searchFarmer}
               onChange={e => setSearchFarmer(e.target.value)}
             />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {farmers.filter(f => f.name.includes(searchFarmer) || f.phone.includes(searchFarmer)).map(f => (
            <button 
              key={f.id}
              onClick={() => {
                setSelectedFarmerId(f.id);
                setShowFarmerSelect(false);
              }}
              className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl active:bg-emerald-50"
            >
              <div className="text-left">
                <div className="font-bold text-gray-800">{f.name}</div>
                <div className="text-xs text-gray-500">{f.address}</div>
              </div>
              {selectedFarmerId === f.id && <Check className="w-5 h-5 text-emerald-600" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const SeedForm = () => (
    <div className="fixed inset-0 bg-white z-50 flex flex-col animate-slide-up">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
        <button onClick={resetForm} className="text-gray-500">取消</button>
        <h3 className="font-bold text-lg">发放种苗</h3>
        <button onClick={handleSubmit} className="text-emerald-600 font-bold">提交</button>
      </div>
      <div className="p-5 space-y-6 flex-1 overflow-y-auto bg-gray-50">
        <div className="bg-white p-4 rounded-2xl shadow-sm space-y-4">
          <div onClick={() => setShowFarmerSelect(true)} className="space-y-1 active:opacity-70">
            <label className="text-xs font-bold text-gray-500">接收农户</label>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
               <span className={`text-lg ${selectedFarmerId ? 'text-gray-900 font-bold' : 'text-gray-400'}`}>
                 {getSelectedFarmerName()}
               </span>
               <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500">种苗品类</label>
            <select 
              className="w-full py-2 bg-transparent border-b border-gray-100 text-lg font-bold text-gray-900 outline-none"
              value={formData.seedType}
              onChange={e => setFormData({...formData, seedType: e.target.value})}
            >
              <option value="优质稻谷A">优质稻谷A (水稻)</option>
              <option value="玉米B号">玉米B号 (旱地)</option>
              <option value="土豆C系">土豆C系 (高产)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500">发放数量 (kg)</label>
            <input 
              type="number" 
              placeholder="0.00"
              className="w-full py-2 bg-transparent border-b border-gray-100 text-3xl font-bold text-emerald-600 outline-none placeholder-gray-200"
              value={formData.quantity}
              onChange={e => setFormData({...formData, quantity: e.target.value})}
            />
          </div>
        </div>

        <div className="text-xs text-gray-400 px-2">
          * 提交后系统将自动扣减库存并生成农户领取记录。
        </div>
      </div>
    </div>
  );

  const GuideForm = () => (
    <div className="fixed inset-0 bg-white z-50 flex flex-col animate-slide-up">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
        <button onClick={resetForm} className="text-gray-500">取消</button>
        <h3 className="font-bold text-lg">种植指导</h3>
        <button onClick={handleSubmit} className="text-blue-600 font-bold">保存</button>
      </div>
      <div className="p-5 space-y-6 flex-1 overflow-y-auto bg-gray-50">
        <div className="bg-white p-4 rounded-2xl shadow-sm space-y-4">
          <div onClick={() => setShowFarmerSelect(true)} className="space-y-1 active:opacity-70">
            <label className="text-xs font-bold text-gray-500">指导对象</label>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
               <span className={`text-lg ${selectedFarmerId ? 'text-gray-900 font-bold' : 'text-gray-400'}`}>
                 {getSelectedFarmerName()}
               </span>
               <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500">指导类型</label>
            <div className="flex gap-2 mt-2">
               {['fertilizer', 'pesticide', 'technical'].map(type => (
                 <button
                   key={type}
                   type="button"
                   onClick={() => setFormData({...formData, guidanceType: type})}
                   className={`px-4 py-2 rounded-xl text-sm font-bold border ${
                     formData.guidanceType === type 
                       ? 'bg-blue-600 text-white border-blue-600' 
                       : 'bg-white text-gray-600 border-gray-200'
                   }`}
                 >
                   {type === 'fertilizer' ? '施肥' : type === 'pesticide' ? '打药' : '技术'}
                 </button>
               ))}
            </div>
          </div>

          <div className="space-y-1 pt-2">
            <label className="text-xs font-bold text-gray-500">指导内容/备注</label>
            <textarea 
              rows={4}
              placeholder="请输入详细的指导建议..."
              className="w-full p-3 bg-gray-50 rounded-xl mt-2 outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            />
          </div>

          <div className="pt-2">
             <button type="button" className="w-20 h-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
               <Camera className="w-6 h-6 mb-1" />
               <span className="text-xs">拍照</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  );

  const BuyForm = () => (
    <div className="fixed inset-0 bg-white z-50 flex flex-col animate-slide-up">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
        <button onClick={resetForm} className="text-gray-500">取消</button>
        <h3 className="font-bold text-lg">收购录入</h3>
        <button onClick={handleSubmit} className="text-orange-600 font-bold">确认收购</button>
      </div>
      <div className="p-5 space-y-6 flex-1 overflow-y-auto bg-gray-50">
        <div className="bg-white p-4 rounded-2xl shadow-sm space-y-4">
          <div onClick={() => setShowFarmerSelect(true)} className="space-y-1 active:opacity-70">
            <label className="text-xs font-bold text-gray-500">交售农户</label>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
               <span className={`text-lg ${selectedFarmerId ? 'text-gray-900 font-bold' : 'text-gray-400'}`}>
                 {getSelectedFarmerName()}
               </span>
               <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">收购品类</label>
                <select 
                  className="w-full py-2 bg-transparent border-b border-gray-100 font-bold text-gray-900 outline-none"
                  value={formData.productType}
                  onChange={e => setFormData({...formData, productType: e.target.value})}
                >
                  <option value="成熟稻谷">成熟稻谷</option>
                  <option value="干玉米">干玉米</option>
                  <option value="油菜籽">油菜籽</option>
                </select>
             </div>
             <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">单价 (元/kg)</label>
                <input 
                  type="number" 
                  className="w-full py-2 bg-transparent border-b border-gray-100 font-bold text-gray-900 outline-none"
                  placeholder="0.00"
                  value={formData.pricePerKg}
                  onChange={e => setFormData({...formData, pricePerKg: e.target.value})}
                />
             </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500">收购重量 (kg)</label>
            <input 
              type="number" 
              placeholder="0.00"
              className="w-full py-2 bg-transparent border-b border-gray-100 text-3xl font-bold text-orange-600 outline-none placeholder-gray-200"
              value={formData.quantity}
              onChange={e => setFormData({...formData, quantity: e.target.value})}
            />
          </div>

          <div className="bg-orange-50 p-4 rounded-xl flex justify-between items-center">
             <span className="text-orange-800 font-medium">预计总额</span>
             <span className="text-2xl font-bold text-orange-600">
               ¥{((Number(formData.quantity) || 0) * (Number(formData.pricePerKg) || 0)).toFixed(2)}
             </span>
          </div>
        </div>
      </div>
    </div>
  );

  // --- Main Content Render ---

  const renderContent = () => {
    if (activeSegment === 'seeds') return (
      <div className="space-y-3 pb-20">
         {seedRecords.map(r => (
           <div key={r.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between animate-fade-in">
             <div className="flex items-center gap-3">
               <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl">
                 <Sprout className="w-5 h-5" />
               </div>
               <div>
                 <h4 className="font-bold text-gray-800">{r.farmerName}</h4>
                 <p className="text-xs text-gray-500 mt-0.5">{r.seedType} • {r.quantity}kg</p>
               </div>
             </div>
             <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">{r.date}</span>
           </div>
         ))}
         <button 
           onClick={() => { resetForm(); setShowForm('seed'); }}
           className="w-full py-3 border-2 border-dashed border-emerald-300 text-emerald-600 rounded-2xl flex items-center justify-center gap-2 font-medium mt-4 hover:bg-emerald-50 active:scale-95 transition-all"
         >
           <Plus className="w-5 h-5" /> 发放登记
         </button>
      </div>
    );

    if (activeSegment === 'guide') return (
      <div className="space-y-3 pb-20">
         {guidanceRecords.map(r => (
           <div key={r.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 animate-fade-in">
             <div className="flex justify-between items-start mb-2">
               <div className="flex items-center gap-2">
                 <div className={`w-2 h-2 rounded-full ${r.guidanceType === 'pesticide' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                 <h4 className="font-bold text-gray-800">
                   {r.guidanceType === 'fertilizer' ? '施肥指导' : r.guidanceType === 'pesticide' ? '病害防治' : '技术指导'}
                 </h4>
               </div>
               <span className="text-xs text-gray-400">{r.date}</span>
             </div>
             <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl mb-2">{r.notes}</p>
             <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">农户: {r.farmerName}</span>
                <span className="text-xs text-gray-400">技术员: {r.technician}</span>
             </div>
           </div>
         ))}
         <button 
           onClick={() => { resetForm(); setShowForm('guide'); }}
           className="w-full py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-2xl flex items-center justify-center gap-2 font-medium mt-4 hover:bg-blue-50 active:scale-95 transition-all"
         >
           <Plus className="w-5 h-5" /> 新增指导
         </button>
      </div>
    );

    if (activeSegment === 'buy') return (
      <div className="space-y-3 pb-20">
         {acquisitions.map(r => (
           <div key={r.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 animate-fade-in">
             <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                   <div className="bg-orange-100 text-orange-600 p-2 rounded-xl">
                     <ShoppingBag className="w-5 h-5" />
                   </div>
                   <div>
                     <h4 className="font-bold text-gray-800">{r.farmerName}</h4>
                     <p className="text-xs text-gray-500">{r.date}</p>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-lg font-bold text-orange-600">¥{r.totalAmount.toLocaleString()}</p>
                   <span className={`text-[10px] px-1.5 py-0.5 rounded ${r.status === 'settled' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      {r.status === 'settled' ? '已结算' : '待结算'}
                   </span>
                </div>
             </div>
             <div className="flex gap-2 text-xs text-gray-600 bg-gray-50 p-2 rounded-lg justify-between">
                <span>品类: {r.productType}</span>
                <span>重量: {r.quantity}kg @ ¥{r.pricePerKg}/kg</span>
             </div>
           </div>
         ))}
         <button 
           onClick={() => { resetForm(); setShowForm('buy'); }}
           className="w-full py-3 border-2 border-dashed border-orange-300 text-orange-600 rounded-2xl flex items-center justify-center gap-2 font-medium mt-4 hover:bg-orange-50 active:scale-95 transition-all"
         >
           <Plus className="w-5 h-5" /> 收购录入
         </button>
      </div>
    );

    if (activeSegment === 'stock') return (
      <div className="grid grid-cols-2 gap-3 pb-20 animate-fade-in">
        {inventory.map((item, idx) => (
          <div key={idx} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-50 flex flex-col justify-between h-32">
             <div className="flex justify-between items-start">
                <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
                  <Package className="w-4 h-4" />
                </div>
                <span className="text-xs text-gray-400 font-mono">{item.unit}</span>
             </div>
             <div>
                <h4 className="text-2xl font-bold text-gray-800">{item.quantity}</h4>
                <p className="text-xs text-gray-500 font-medium truncate mb-1">{item.name}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-400">
                  <MapPin className="w-3 h-3" /> {item.location}
                </div>
             </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="space-y-4">
        {/* Top Segment Control */}
        <div className="bg-white p-1 rounded-2xl shadow-sm flex overflow-x-auto no-scrollbar">
          {[
            { id: 'seeds', label: '种苗发放' },
            { id: 'guide', label: '种植指导' },
            { id: 'buy', label: '收购管理' },
            { id: 'stock', label: '库存查询' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSegment(tab.id as any)}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl whitespace-nowrap px-2 transition-all ${
                activeSegment === tab.id 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Content */}
        <div className="min-h-[60vh]">
          {renderContent()}
        </div>
      </div>

      {/* Overlays */}
      {showForm === 'seed' && <SeedForm />}
      {showForm === 'guide' && <GuideForm />}
      {showForm === 'buy' && <BuyForm />}
      {showFarmerSelect && <FarmerSelectModal />}

      {/* Toast */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-black/80 text-white px-6 py-3 rounded-full text-sm font-medium animate-fade-in z-[70]">
          {toast}
        </div>
      )}
    </>
  );
};

export default Operations;