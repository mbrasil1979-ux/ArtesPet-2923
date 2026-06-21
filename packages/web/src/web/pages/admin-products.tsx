import { useState, useEffect } from "react";

type Product = {
  id: string;
  name: string;
  description: string | null;
  basePrice: number;
  image: string | null;
  category: string;
  active: boolean;
  sizes: Array<{ id?: number; label: string; multiplier: number }>;
};

export default function AdminProductsPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Form state for create/edit
  const [formData, setFormData] = useState<Partial<Product>>({
    id: "",
    name: "",
    description: "",
    basePrice: 0,
    image: "",
    category: "outros",
    sizes: [{ label: "Padrão", multiplier: 1 }],
  });

  // Check auth on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("admin-token");
    if (savedToken) {
      setToken(savedToken);
      setAuthenticated(true);
      loadProducts(savedToken);
    } else {
      window.location.href = "/admin";
    }
  }, []);

  const loadProducts = async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", {
        headers: { "x-admin-token": authToken },
      });
      if (!res.ok) {
        setError("Erro ao carregar produtos");
        return;
      }
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      setError("Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!token) return;
    if (!formData.id || !formData.name || !formData.basePrice) {
      setError("Preencha os campos obrigatórios");
      return;
    }

    try {
      const method = isEditing ? "PATCH" : "POST";
      const url = isEditing ? `/api/admin/products/${formData.id}` : "/api/admin/products";
      
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": token,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Erro ao salvar");
        return;
      }

      await loadProducts(token);
      setIsEditing(false);
      setIsCreating(false);
      setFormData({
        id: "",
        name: "",
        description: "",
        basePrice: 0,
        image: "",
        category: "outros",
        sizes: [{ label: "Padrão", multiplier: 1 }],
      });
      setSelectedProduct(null);
    } catch (err) {
      setError("Erro ao salvar produto");
    }
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm("Tem certeza que deseja deletar este produto?")) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
        headers: { "x-admin-token": token },
      });

      if (!res.ok) {
        setError("Erro ao deletar produto");
        return;
      }

      await loadProducts(token);
      setSelectedProduct(null);
    } catch (err) {
      setError("Erro ao deletar produto");
    }
  };

  const handleAddSize = () => {
    setFormData({
      ...formData,
      sizes: [
        ...(formData.sizes || []),
        { label: "", multiplier: 1 },
      ],
    });
  };

  const handleRemoveSize = (index: number) => {
    setFormData({
      ...formData,
      sizes: (formData.sizes || []).filter((_, i) => i !== index),
    });
  };

  const handleEditClick = (product: Product) => {
    setSelectedProduct(product);
    setFormData(product);
    setIsEditing(true);
  };

  const handleCreateClick = () => {
    setFormData({
      id: "",
      name: "",
      description: "",
      basePrice: 0,
      image: "",
      category: "outros",
      sizes: [{ label: "Padrão", multiplier: 1 }],
    });
    setIsCreating(true);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setSelectedProduct(null);
    setFormData({
      id: "",
      name: "",
      description: "",
      basePrice: 0,
      image: "",
      category: "outros",
      sizes: [{ label: "Padrão", multiplier: 1 }],
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-display text-green-700">ArtePets Admin</h1>
            <p className="text-sm text-gray-600">Gerenciar Produtos</p>
          </div>
          <a
            href="/admin"
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
          >
            ← Voltar
          </a>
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
          {/* Lista de Produtos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-100 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-800">
                  Produtos ({products.length})
                </h2>
                <button
                  onClick={handleCreateClick}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm"
                >
                  + Novo Produto
                </button>
              </div>

              {loading && !products.length ? (
                <div className="p-8 text-center text-gray-500">
                  Carregando produtos...
                </div>
              ) : products.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  Nenhum produto encontrado
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        setSelectedProduct(product);
                        setFormData(product);
                        setIsEditing(false);
                        setIsCreating(false);
                      }}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition ${
                        selectedProduct?.id === product.id ? "bg-blue-50" : ""
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-800">{product.name}</p>
                          <p className="text-sm text-gray-600">ID: {product.id}</p>
                          <p className="text-sm text-green-600 font-semibold">
                            R$ {product.basePrice.toFixed(2)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {product.sizes?.length || 0} tamanhos • Categoria: {product.category}
                          </p>
                        </div>
                        <span
                          className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                            product.active
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {product.active ? "Ativo" : "Inativo"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Detalhe/Edição */}
          <div>
            {isCreating || isEditing ? (
              <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 bg-gray-100 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-800">
                    {isCreating ? "Novo Produto" : "Editar Produto"}
                  </h3>
                </div>

                <div className="px-6 py-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      ID (único) *
                    </label>
                    <input
                      type="text"
                      disabled={isEditing}
                      value={formData.id || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, id: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm disabled:bg-gray-100"
                      placeholder="ex: quadro-grande"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      value={formData.name || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="ex: Quadro Personalizado"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Descrição
                    </label>
                    <textarea
                      value={formData.description || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      rows={3}
                      placeholder="Descrição do produto"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preço Base (BRL) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.basePrice || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          basePrice: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="149.90"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Imagem (URL)
                    </label>
                    <input
                      type="text"
                      value={formData.image || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="/gallery/quadro.png"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Categoria
                    </label>
                    <select
                      value={formData.category || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    >
                      <option value="quadros">Quadros</option>
                      <option value="canecas">Canecas</option>
                      <option value="almofadas">Almofadas</option>
                      <option value="outros">Outros</option>
                    </select>
                  </div>

                  {/* Tamanhos */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        Tamanhos
                      </label>
                      <button
                        onClick={handleAddSize}
                        className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
                      >
                        + Adicionar
                      </button>
                    </div>
                    <div className="space-y-2">
                      {(formData.sizes || []).map((size, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={size.label}
                            onChange={(e) => {
                              const newSizes = [...(formData.sizes || [])];
                              newSizes[idx].label = e.target.value;
                              setFormData({ ...formData, sizes: newSizes });
                            }}
                            className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="ex: M"
                          />
                          <input
                            type="number"
                            step="0.1"
                            value={size.multiplier}
                            onChange={(e) => {
                              const newSizes = [...(formData.sizes || [])];
                              newSizes[idx].multiplier =
                                parseFloat(e.target.value) || 1;
                              setFormData({ ...formData, sizes: newSizes });
                            }}
                            className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="1.0"
                          />
                          <button
                            onClick={() => handleRemoveSize(idx)}
                            className="text-red-600 hover:text-red-700 text-sm"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={handleSave}
                      className="flex-1 bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700"
                    >
                      Salvar
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 bg-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-400"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            ) : selectedProduct ? (
              <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 bg-gray-100 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-800">
                    {selectedProduct.name}
                  </h3>
                </div>

                <div className="px-6 py-6 space-y-4">
                  <div>
                    <p className="text-xs text-gray-600">ID</p>
                    <p className="font-mono text-sm">{selectedProduct.id}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">Preço Base</p>
                    <p className="text-lg font-semibold text-green-600">
                      R$ {selectedProduct.basePrice.toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">Categoria</p>
                    <p className="text-sm">{selectedProduct.category}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">Tamanhos ({selectedProduct.sizes?.length || 0})</p>
                    <div className="text-sm space-y-1">
                      {selectedProduct.sizes?.map((s, i) => (
                        <p key={i}>
                          {s.label} <span className="text-gray-500">×{s.multiplier}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={() => handleEditClick(selectedProduct)}
                      className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(selectedProduct.id)}
                      className="flex-1 bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700"
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center text-gray-500">
                Selecione um produto ou crie um novo
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
