import { useState, useEffect } from "react";

type Order = {
  id: number;
  code: string;
  customerName: string | null;
  customerEmail: string | null;
  customerPhone: string | null;
  petName: string | null;
  petBreed: string | null;
  petAge: string | null;
  notes: string | null;
  photoKey: string | null;
  productId: string;
  productName: string;
  productSize: string | null;
  quantity: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  address: string | null;
  createdAt: string;
};

const STATUS_FLOW = [
  "foto_recebida",
  "arte_producao",
  "aguardando_aprovacao",
  "producao",
  "enviado",
];

const PAYMENT_STATUS = ["pendente", "pago", "cancelado"];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Check if token exists in localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem("admin-token");
    if (savedToken) {
      setToken(savedToken);
      setAuthenticated(true);
      loadOrders(savedToken);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao autenticar");
        return;
      }
      localStorage.setItem("admin-token", data.token);
      setToken(data.token);
      setAuthenticated(true);
      setPassword("");
      loadOrders(data.token);
    } catch (err) {
      setError("Erro ao conectar com servidor");
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { "x-admin-token": authToken },
      });
      if (!res.ok) {
        setError("Erro ao carregar pedidos");
        return;
      }
      const data = await res.json();
      setOrders(data.orders);
    } catch (err) {
      setError("Erro ao carregar pedidos");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": token,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) {
        setError("Erro ao atualizar status");
        return;
      }
      const data = await res.json();
      setOrders(orders.map((o) => (o.id === orderId ? data.order : o)));
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(data.order);
      }
    } catch (err) {
      setError("Erro ao atualizar status");
    }
  };

  const handlePaymentStatusChange = async (orderId: number, newStatus: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": token,
        },
        body: JSON.stringify({ paymentStatus: newStatus }),
      });
      if (!res.ok) {
        setError("Erro ao atualizar status de pagamento");
        return;
      }
      const data = await res.json();
      setOrders(orders.map((o) => (o.id === orderId ? data.order : o)));
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(data.order);
      }
    } catch (err) {
      setError("Erro ao atualizar status de pagamento");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin-token");
    setToken(null);
    setAuthenticated(false);
    setOrders([]);
    setSelectedOrder(null);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-beige flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full border border-green-200">
          <h1 className="text-3xl font-display text-green-700 mb-2">ArtePets</h1>
          <p className="text-gray-600 mb-8">Painel Administrativo</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Senha Admin
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Digite a senha"
                disabled={loading}
              />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition"
            >
              {loading ? "Autenticando..." : "Entrar"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-display text-green-700">ArtePets Admin</h1>
            <a
              href="/admin/produtos"
              className="text-sm bg-green-100 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-200 transition font-medium"
            >
              Gerenciar Produtos
            </a>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
            <button
              onClick={() => setError(null)}
              className="ml-4 text-sm underline"
            >
              Descartar
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de Pedidos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-100 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">
                  Pedidos ({orders.length})
                </h2>
              </div>

              {loading && !orders.length ? (
                <div className="p-8 text-center text-gray-500">
                  Carregando pedidos...
                </div>
              ) : orders.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  Nenhum pedido encontrado
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left font-semibold text-gray-700">
                          Código
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-gray-700">
                          Cliente
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-gray-700">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-gray-700">
                          Pagamento
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-gray-700">
                          Data
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          onClick={() => setSelectedOrder(order)}
                          className={`border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition ${
                            selectedOrder?.id === order.id ? "bg-blue-50" : ""
                          }`}
                        >
                          <td className="px-6 py-4 font-mono font-semibold text-green-700">
                            {order.code}
                          </td>
                          <td className="px-6 py-4 text-gray-800">
                            {order.customerName || "—"}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                                order.paymentStatus === "pago"
                                  ? "bg-green-100 text-green-800"
                                  : order.paymentStatus === "cancelado"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {order.paymentStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-500 text-xs">
                            {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Detalhe do Pedido */}
          <div>
            {selectedOrder ? (
              <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden sticky top-24">
                <div className="px-6 py-4 bg-gray-100 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-800">
                    {selectedOrder.code}
                  </h3>
                </div>

                <div className="px-6 py-6 space-y-6">
                  {/* Cliente */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Cliente
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-gray-600">Nome:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.customerName || "—"}
                        </span>
                      </p>
                      <p>
                        <span className="text-gray-600">Email:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.customerEmail || "—"}
                        </span>
                      </p>
                      <p>
                        <span className="text-gray-600">Telefone:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.customerPhone || "—"}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Pet */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Pet
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-gray-600">Nome:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.petName || "—"}
                        </span>
                      </p>
                      <p>
                        <span className="text-gray-600">Raça:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.petBreed || "—"}
                        </span>
                      </p>
                      <p>
                        <span className="text-gray-600">Idade:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.petAge || "—"}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Foto */}
                  {selectedOrder.photoKey && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        Foto
                      </h4>
                      <img
                        src={`${import.meta.env.VITE_S3_ENDPOINT}/${import.meta.env.VITE_S3_BUCKET}/${selectedOrder.photoKey}`}
                        alt="Pet"
                        className="w-full rounded-lg border border-gray-200"
                      />
                    </div>
                  )}

                  {/* Produto */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Pedido
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-gray-600">Produto:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.productName}
                        </span>
                      </p>
                      <p>
                        <span className="text-gray-600">Tamanho:</span>{" "}
                        <span className="font-medium">
                          {selectedOrder.productSize || "—"}
                        </span>
                      </p>
                      <p>
                        <span className="text-gray-600">Quantidade:</span>{" "}
                        <span className="font-medium">{selectedOrder.quantity}</span>
                      </p>
                      <p>
                        <span className="text-gray-600">Total:</span>{" "}
                        <span className="font-bold">
                          R$ {selectedOrder.totalAmount.toFixed(2)}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Notas */}
                  {selectedOrder.notes && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        Notas
                      </h4>
                      <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                        {selectedOrder.notes}
                      </p>
                    </div>
                  )}

                  {/* Status */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Status do Trabalho
                    </h4>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) =>
                        handleStatusChange(selectedOrder.id, e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      {STATUS_FLOW.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Pagamento */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Status do Pagamento
                    </h4>
                    <select
                      value={selectedOrder.paymentStatus}
                      onChange={(e) =>
                        handlePaymentStatusChange(selectedOrder.id, e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      {PAYMENT_STATUS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Endereço */}
                  {selectedOrder.address && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        Endereço
                      </h4>
                      <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                        {selectedOrder.address}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center text-gray-500">
                Selecione um pedido para ver detalhes
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
