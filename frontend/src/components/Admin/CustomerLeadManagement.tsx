import React, { useEffect, useState } from "react";
import {
  AdminCustomerService,
  CustomerStatsResponse,
  CustomerItemResponse,
  CustomerDetailResponse,
} from "@/services/api/adminCustomers";
import {
  Users,
  UserCheck,
  PhoneCall,
  MessageSquare,
  CheckCircle,
  Search,
  Eye,
  RefreshCw,
  X,
  FileText,
  Home,
  Clock,
} from "lucide-react";

export const CustomerLeadManagement: React.FC = () => {
  const [stats, setStats] = useState<CustomerStatsResponse | null>(null);
  const [customers, setCustomers] = useState<CustomerItemResponse[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [customerDetail, setCustomerDetail] = useState<CustomerDetailResponse | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [newStatus, setNewStatus] = useState<"NEW" | "CONTACTED" | "CONSULTING" | "CLOSED">("NEW");
  const [statusNotes, setStatusNotes] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const statsRes = await AdminCustomerService.getDashboardStats();
      setStats(statsRes);

      const listRes = await AdminCustomerService.listCustomers({
        status: statusFilter || undefined,
        search: searchQuery || undefined,
        limit: 100,
      });
      setCustomers(listRes.items);
    } catch {
      // Graceful fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [statusFilter]);

  const handleOpenDetail = async (customerId: string) => {
    setSelectedCustomerId(customerId);
    setCustomerDetail(null);
    try {
      const detail = await AdminCustomerService.getCustomerDetail(customerId);
      setCustomerDetail(detail);
      setNewStatus(detail.selections[0]?.status as any || "NEW");
    } catch {
      // Error handling
    }
  };

  const handleUpdateStatus = async () => {
    if (!selectedCustomerId) return;
    setUpdatingStatus(true);
    try {
      const updated = await AdminCustomerService.updateCustomerStatus(selectedCustomerId, {
        status: newStatus,
        notes: statusNotes,
      });
      setCustomerDetail(updated);
      fetchData();
    } catch {
      // Error handling
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusBadge = (statusStr: string) => {
    switch (statusStr) {
      case "NEW":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            Khách hàng mới
          </span>
        );
      case "CONTACTED":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Đã liên hệ
          </span>
        );
      case "CONSULTING":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
            Đang tư vấn
          </span>
        );
      case "CLOSED":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Đã chốt hợp đồng
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            {statusStr}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 text-slate-900">
      {/* Header Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-3">
            <Users className="w-7 h-7 text-blue-600" />
            <span>Quản Lý Khách Hàng Lead & Tư Vấn</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Danh sách khách hàng gửi yêu cầu tư vấn và chốt mẫu nhà từ hệ thống.
          </p>
        </div>

        <button
          onClick={fetchData}
          className="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 hover:text-blue-600 transition-colors shadow-xs"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-blue-600" : ""}`} />
        </button>
      </div>

      {/* Dashboard Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Tổng Leads</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">{stats?.total_leads || 0}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-blue-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-blue-700">Khách Hàng Mới</span>
            <UserCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-blue-600 mt-2">{stats?.new_leads || 0}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-amber-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-amber-700">Đã Liên Hệ</span>
            <PhoneCall className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-amber-600 mt-2">{stats?.contacted_leads || 0}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-purple-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-purple-700">Đang Tư Vấn</span>
            <MessageSquare className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-purple-600 mt-2">{stats?.consulting_leads || 0}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-xs col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-700">Đã Chốt Hợp Đồng</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 mt-2">{stats?.closed_leads || 0}</div>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-1 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {[
            { id: "", label: "Tất cả" },
            { id: "NEW", label: "Mới" },
            { id: "CONTACTED", label: "Đã liên hệ" },
            { id: "CONSULTING", label: "Đang tư vấn" },
            { id: "CLOSED", label: "Đã chốt" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm theo Tên hoặc SĐT..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchData()}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 shadow-xs"
          />
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Khách Hàng</th>
                <th className="p-4">Số Điện Thoại</th>
                <th className="p-4">Trạng Thái</th>
                <th className="p-4 text-center">Khảo Sát</th>
                <th className="p-4 text-center">Mẫu Nhà Chốt</th>
                <th className="p-4">Ngày Đăng Ký</th>
                <th className="p-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    Chưa có dữ liệu khách hàng nào.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-900">
                      <div>{c.full_name}</div>
                      {c.email && <div className="text-[10px] text-slate-500 font-normal">{c.email}</div>}
                    </td>
                    <td className="p-4 font-mono font-semibold text-blue-600">{c.phone}</td>
                    <td className="p-4">{getStatusBadge(c.status)}</td>
                    <td className="p-4 text-center font-bold text-slate-700">{c.total_surveys}</td>
                    <td className="p-4 text-center font-bold text-blue-600">{c.total_selections}</td>
                    <td className="p-4 text-slate-500">
                      {new Date(c.created_at).toLocaleDateString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleOpenDetail(c.id)}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-300 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-blue-600" />
                        <span>Chi tiết</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer / Modal */}
      {selectedCustomerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {customerDetail?.full_name || "Đang tải..."}
                  </h3>
                  <p className="text-xs text-blue-600 font-mono">
                    SĐT: {customerDetail?.phone}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedCustomerId(null)}
                className="p-2 text-slate-500 hover:text-slate-800 rounded-xl bg-white border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 overflow-y-auto space-y-6">
              {!customerDetail ? (
                <div className="p-12 text-center text-slate-500">Đang tải thông tin chi tiết...</div>
              ) : (
                <>
                  {/* Status Update Form */}
                  <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-200 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span>Cập nhật trạng thái tư vấn</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                          Trạng thái
                        </label>
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as any)}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-blue-500 shadow-xs"
                        >
                          <option value="NEW">NEW — Khách hàng mới</option>
                          <option value="CONTACTED">CONTACTED — Đã gọi điện/liên hệ</option>
                          <option value="CONSULTING">CONSULTING — Đang lập phương án tư vấn</option>
                          <option value="CLOSED">CLOSED — Đã chốt hợp đồng</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                          Ghi chú tư vấn
                        </label>
                        <input
                          type="text"
                          placeholder="Ví dụ: Đã gọi điện hẹn gặp KTS ngày mai..."
                          value={statusNotes}
                          onChange={(e) => setStatusNotes(e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-xs"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={handleUpdateStatus}
                        disabled={updatingStatus}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs"
                      >
                        {updatingStatus ? "Đang lưu..." : "Lưu thay đổi"}
                      </button>
                    </div>
                  </div>

                  {/* House Selections */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center space-x-2">
                      <Home className="w-4 h-4 text-blue-600" />
                      <span>Mẫu nhà đã chốt ({customerDetail.selections.length})</span>
                    </h4>
                    {customerDetail.selections.length === 0 ? (
                      <p className="text-xs text-slate-500 italic">Chưa chốt mẫu nhà nào.</p>
                    ) : (
                      customerDetail.selections.map((sel) => (
                        <div key={sel.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 text-sm">
                              {sel.house_plan?.name || "Mẫu nhà đã chọn"}
                            </span>
                            <span className="text-xs font-mono text-blue-600 font-bold">
                              {sel.house_plan?.code}
                            </span>
                          </div>
                          {sel.notes && (
                            <p className="text-xs text-slate-600">Ghi chú: {sel.notes}</p>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Surveys */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span>Khảo sát đã gửi ({customerDetail.surveys.length})</span>
                    </h4>
                    {customerDetail.surveys.length === 0 ? (
                      <p className="text-xs text-slate-500 italic">Chưa có khảo sát nào.</p>
                    ) : (
                      customerDetail.surveys.map((sur) => (
                        <div key={sur.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1">
                          <div className="font-bold text-blue-600">
                            Đất: {sur.land_width}m × {sur.land_length}m ({sur.land_area}m²)
                          </div>
                          <div className="text-slate-700">
                            Quy mô: {sur.number_of_floors} tầng | {sur.bedroom_count} PN, {sur.bathroom_count} WC | Tuổi: {sur.owner_age}
                          </div>
                          <div className="text-emerald-700 font-bold">
                            Ngân sách: {(sur.budget / 1000000000).toFixed(2)} Tỷ VNĐ
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
