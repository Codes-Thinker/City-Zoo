import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../../context/useauth";

const AdminLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen p-6">
      <div className="mb-6 flex items-center justify-between border-b border-slate-300 pb-4">
        <p className="text-base text-slate-700">Admin: {user?.name}</p>
        <button
          type="button"
          onClick={logout}
          className="cursor-pointer rounded bg-[#0f5a2e] px-4 py-2 text-white"
        >
          Logout
        </button>
      </div>
      <Suspense fallback={<p>Loading...</p>}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default AdminLayout;