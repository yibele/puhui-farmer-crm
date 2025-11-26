import React, { useState } from 'react';
import { Settlement } from '../types';
import { CheckCircle, Clock, ChevronRight, Filter, X, ArrowLeft, Receipt } from 'lucide-react';

interface SettlementProps {
  settlements: Settlement[];
  onUpdateSettlement: (id: string, updates: Partial<Settlement>) => void;
}

const Settlement: React.FC<SettlementProps> = ({ settlements, onUpdateSettlement }) => {
  const [selectedSettlement, setSelectedSettlement] = useState<Settlement | null>(null);

  const handlePay = () => {
    if (selectedSettlement) {
      onUpdateSettlement(selectedSettlement.id, { status: 'paid' });
      setSelectedSettlement({ ...selectedSettlement, status: 'paid' }); // Optimistic UI update
    }
  };

  const DetailView = () => {
    if (!selectedSettlement) return null;
    
    return (
       <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col animate-slide-up">
         {/* Header */}
         <div className="bg-white p-4 flex items-center gap-4 border-b border-gray-100 shadow-sm">
           <button onClick={() => setSelectedSettlement(null)} className="p-2 hover:bg-gray-50 rounded-full">
             <ArrowLeft className="w-5 h-5 text-gray-600" />
           </button>
           <h3 className="font-bold text-lg text-gray-800">结算详情</h3>
         </div>

         <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Main Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center relative overflow-hidden">
               <div className={`absolute top-0 left-0 right-0 h-2 ${selectedSettlement.status === 'paid' ? 'bg-emerald-500' : 'bg-yellow-500'}`}></div>
               <p className="text-gray-500 text-sm mb-1">应付总额</p>
               <h2 className="text-4xl font-bold text-gray-900 mb-2">¥{selectedSettlement.finalPayment.toLocaleString()}</h2>
               <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                 selectedSettlement.status === 'paid' ? 'bg-emerald-100 text-emerald-600' : 'bg-yellow-100 text-yellow-600'
               }`}>
                 {selectedSettlement.status === 'paid' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                 {selectedSettlement.status === 'paid' ? '已支付' : '待支付'}
               </div>
            </div>

            {/* Breakdown */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
               <div className="p-4 border-b border-gray-50 font-bold text-gray-800 flex items-center gap-2">
                 <Receipt className="w-4 h-4 text-gray-400" /> 费用明细
               </div>
               <div className="p-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">农户姓名</span>
                    <span className="font-medium">{selectedSettlement.farmerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">结算单号</span>
                    <span className="font-medium font-mono text-gray-400">#{selectedSettlement.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">收购总额</span>
                    <span className="font-medium">¥{selectedSettlement.totalAcquisitionAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-red-500">
                    <span>扣除项 (物资/借款)</span>
                    <span className="font-medium">- ¥{selectedSettlement.deductions.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between font-bold text-lg">
                    <span>实付金额</span>
                    <span>¥{selectedSettlement.finalPayment.toLocaleString()}</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Footer Action */}
         <div className="p-4 bg-white border-t border-gray-100 pb-safe">
            {selectedSettlement.status === 'unpaid' ? (
              <button 
                onClick={handlePay}
                className="w-full py-3.5 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 active:scale-95 transition-all"
              >
                确认支付
              </button>
            ) : (
              <button disabled className="w-full py-3.5 bg-gray-100 text-gray-400 rounded-2xl font-bold text-lg flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" /> 支付已完成
              </button>
            )}
         </div>
       </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Filter Header */}
      <div className="flex justify-between items-center mb-2">
         <div className="flex gap-2">
            <button className="px-3 py-1 bg-gray-800 text-white text-xs rounded-full">全部</button>
            <button className="px-3 py-1 bg-white text-gray-500 text-xs rounded-full border border-gray-200">待支付</button>
         </div>
         <button className="p-2 bg-white rounded-full shadow-sm">
           <Filter className="w-4 h-4 text-gray-500" />
         </button>
      </div>

      {/* Cards */}
      <div className="space-y-3 pb-20">
        {settlements.map((item) => (
          <div 
            key={item.id} 
            onClick={() => setSelectedSettlement(item)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50 relative overflow-hidden active:scale-[0.98] transition-transform"
          >
             {/* Status Indicator Stripe */}
             <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.status === 'paid' ? 'bg-emerald-500' : 'bg-yellow-500'}`}></div>
             
             <div className="flex justify-between items-start mb-4 pl-2">
               <div>
                 <div className="flex items-center gap-2">
                   <h3 className="font-bold text-lg text-gray-800">{item.farmerName}</h3>
                   {item.status === 'paid' ? (
                     <CheckCircle className="w-4 h-4 text-emerald-500" />
                   ) : (
                     <Clock className="w-4 h-4 text-yellow-500" />
                   )}
                 </div>
                 <p className="text-xs text-gray-400 mt-1">单号 #{item.id} • {item.date}</p>
               </div>
               <div className="text-right">
                 <p className="text-sm text-gray-400">实付金额</p>
                 <p className="text-2xl font-bold text-gray-900">¥{item.finalPayment.toLocaleString()}</p>
               </div>
             </div>
             
             <div className="flex justify-between items-center bg-gray-50 rounded-xl p-3 pl-4">
                <div className="flex gap-4 text-xs text-gray-500">
                  <span>收购: ¥{item.totalAcquisitionAmount}</span>
                  <span className="text-red-400">扣款: -¥{item.deductions}</span>
                </div>
                <div className="text-xs font-bold text-blue-600 flex items-center">
                  详情 <ChevronRight className="w-3 h-3" />
                </div>
             </div>
          </div>
        ))}
      </div>

      <DetailView />
    </div>
  );
};

export default Settlement;