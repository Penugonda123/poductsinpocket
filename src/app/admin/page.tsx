import { BarChart3, Boxes, Download, PackagePlus, ShieldCheck, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { adminStats, products, sampleOrders, users } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Admin Panel",
  description: "products in pocket admin dashboard, products, users, roles, orders, and reports."
};

const icons = [UsersRound, Boxes, BarChart3, PackagePlus];

export default function AdminPage() {
  return (
    <>
      <PageHeader title="Admin Panel" eyebrow="Store operations" description="Dashboard, total users, total orders, revenue, products, users, roles, order status, and reports." />
      <section className="container-page py-16">
        <div className="grid gap-5 md:grid-cols-4">
          {adminStats.map((stat, index) => {
            const Icon = icons[index];
            return (
              <article key={stat.label} className="surface rounded-md border p-5 shadow-line">
                <Icon className="h-6 w-6 text-leaf-700 dark:text-leaf-300" />
                <p className="mt-4 text-sm text-muted">{stat.label}</p>
                <p className="mt-1 text-2xl font-black">{stat.value}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <section className="surface rounded-md border p-5 shadow-line">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-black">Product Management</h2>
              <button type="button" className="btn-primary"><PackagePlus className="h-4 w-4" /> Add Product</button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="surface-soft">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Brand</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.slice(0, 8).map((product) => (
                    <tr key={product.id} className="border-t" style={{ borderColor: "var(--border)" }}>
                      <td className="px-4 py-3 font-bold">{product.name}</td>
                      <td className="px-4 py-3 text-muted">{product.brand}</td>
                      <td className="px-4 py-3">{formatPrice(product.price)}</td>
                      <td className="px-4 py-3">{product.stock}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button type="button" className="rounded-md border px-3 py-1 text-xs font-bold" style={{ borderColor: "var(--border)" }}>Edit</button>
                          <button type="button" className="rounded-md border px-3 py-1 text-xs font-bold text-red-600" style={{ borderColor: "var(--border)" }}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="surface rounded-md border p-5 shadow-line">
            <h2 className="text-xl font-black">Generate Reports</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Reports API: GET /api/admin/reports returns users, orders, revenue, low stock, and top products.</p>
            <button type="button" className="btn-secondary mt-5 w-full"><Download className="h-4 w-4" /> Download Sales Report</button>
            <div className="mt-6 grid gap-3">
              {products.filter((product) => product.stock <= 15).slice(0, 4).map((product) => (
                <p key={product.id} className="rounded-md border p-3 text-sm" style={{ borderColor: "var(--border)" }}>
                  <span className="block font-bold">{product.name}</span>
                  <span className="text-muted">Low stock: {product.stock}</span>
                </p>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="surface rounded-md border p-5 shadow-line">
            <h2 className="text-xl font-black">User Management & Roles</h2>
            <div className="mt-5 grid gap-3">
              {users.map((user) => (
                <div key={user.id} className="flex flex-col gap-3 rounded-md border p-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <p className="font-black">{user.name}</p>
                    <p className="text-sm text-muted">{user.email}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="chip"><ShieldCheck className="h-3.5 w-3.5" /> {user.role}</span>
                    <button type="button" className="rounded-md border px-3 py-1 text-xs font-bold" style={{ borderColor: "var(--border)" }}>Manage Role</button>
                    <button type="button" className="rounded-md border px-3 py-1 text-xs font-bold text-red-600" style={{ borderColor: "var(--border)" }}>Block User</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="surface rounded-md border p-5 shadow-line">
            <h2 className="text-xl font-black">Order Management</h2>
            <div className="mt-5 grid gap-3">
              {sampleOrders.map((order) => (
                <div key={order.id} className="rounded-md border p-4" style={{ borderColor: "var(--border)" }}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-black">{order.id}</p>
                      <p className="text-sm text-muted">{order.date} · {formatPrice(order.amount)}</p>
                    </div>
                    <select defaultValue={order.status} className="focus-ring rounded-md border bg-transparent px-3 py-2 text-sm" style={{ borderColor: "var(--border)" }}>
                      {["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"].map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
