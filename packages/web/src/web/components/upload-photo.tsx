import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { useMutation } from "@tanstack/react-query";
import { UploadCloud, ImageIcon, CheckCircle2, Loader2, X } from "lucide-react";
import { api } from "../lib/api";

const ACCEPT = ["image/jpeg", "image/png", "image/webp"];
const MAX_MB = 15;

function fmtSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function UploadPhoto() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ code: string } | null>(null);
  const [form, setForm] = useState({
    petName: "",
    petBreed: "",
    petAge: "",
    notes: "",
    name: "",
    email: "",
    phone: "",
  });

  const handleFile = useCallback((f: File) => {
    setError("");
    if (!ACCEPT.includes(f.type)) {
      setError("Formato não aceito. Use JPG, PNG ou WEBP.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`Arquivo muito grande. Máximo ${MAX_MB}MB.`);
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }, []);

  const submit = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error("Selecione uma foto");
      setProgress(10);
      // presign
      const pres = await api.upload.presign.$post({
        json: { filename: file.name, contentType: file.type },
      });
      const { url, key } = await pres.json();
      setProgress(35);
      // upload direto
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", url);
        xhr.setRequestHeader("Content-Type", file.type);
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            setProgress(35 + Math.round((e.loaded / e.total) * 50));
          }
        };
        xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error("Falha no upload")));
        xhr.onerror = () => reject(new Error("Falha no upload"));
        xhr.send(file);
      });
      setProgress(90);
      // cria pedido
      const res = await api.orders["submit-photo"].$post({
        json: {
          photoKey: key,
          petName: form.petName,
          petBreed: form.petBreed,
          petAge: form.petAge,
          notes: form.notes,
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
        },
      });
      const data = await res.json();
      setProgress(100);
      return (data as any).order;
    },
    onSuccess: (order: any) => setDone({ code: order.code }),
    onError: (e: any) => setError(e.message || "Erro ao enviar"),
  });

  function reset() {
    setFile(null);
    setPreview("");
    setProgress(0);
    setDone(null);
    setError("");
    setForm({ petName: "", petBreed: "", petAge: "", notes: "", name: "", email: "", phone: "" });
  }

  return (
    <section id="enviar-foto" className="py-20 sm:py-28 bg-cream-deep">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-coral mb-3">
            O primeiro passo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight">Envie a Foto do Seu Pet</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Receba sua arte sem compromisso. Nossa equipe analisa e retorna rapidinho.
          </p>
        </motion.div>

        <div className="mt-12 rounded-[2rem] bg-white border border-beige shadow-soft p-6 sm:p-9">
          {done ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <CheckCircle2 size={56} className="mx-auto text-turquoise" />
              <h3 className="mt-5 text-2xl">Recebemos sua foto! 🎉</h3>
              <p className="mt-3 text-ink-soft max-w-md mx-auto">
                Nossa equipe vai analisar e retornar em breve. Acompanhe o status do seu pedido com o
                código abaixo.
              </p>
              <div className="mt-5 inline-block rounded-2xl bg-cream-deep px-6 py-3">
                <span className="text-sm text-ink-soft">Código do pedido</span>
                <p className="text-2xl font-display text-turquoise-deep tracking-wide">{done.code}</p>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`/pedido/${done.code}`}
                  className="rounded-full bg-turquoise px-7 py-3 text-sm font-semibold text-white hover:bg-turquoise-deep transition-all"
                >
                  Acompanhar pedido
                </a>
                <button
                  onClick={reset}
                  className="rounded-full bg-white border border-beige px-7 py-3 text-sm font-semibold text-ink"
                >
                  Enviar outra foto
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {/* dropzone */}
              <div>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
                  }}
                  onClick={() => inputRef.current?.click()}
                  className={`relative cursor-pointer rounded-3xl border-2 border-dashed p-6 text-center transition-all min-h-[260px] flex flex-col items-center justify-center ${
                    dragging ? "border-turquoise bg-turquoise/5" : "border-beige bg-cream/50 hover:border-turquoise/50"
                  }`}
                >
                  {preview ? (
                    <>
                      <img src={preview} alt="Pré-visualização" className="max-h-44 rounded-2xl object-contain" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setFile(null);
                          setPreview("");
                        }}
                        className="absolute top-3 right-3 grid place-items-center h-8 w-8 rounded-full bg-white shadow-soft text-ink"
                      >
                        <X size={16} />
                      </button>
                      {file && (
                        <p className="mt-3 text-xs text-ink-soft">
                          {file.name} • {fmtSize(file.size)}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="grid place-items-center h-14 w-14 rounded-full bg-turquoise/10 text-turquoise-deep">
                        <UploadCloud size={26} />
                      </span>
                      <p className="mt-4 font-semibold">Arraste e solte aqui</p>
                      <p className="text-sm text-ink-soft mt-1">ou clique para selecionar</p>
                      <p className="text-xs text-ink-soft/70 mt-3 flex items-center gap-1">
                        <ImageIcon size={13} /> JPG, PNG ou WEBP • até {MAX_MB}MB
                      </p>
                    </>
                  )}
                  <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                  />
                </div>

                {progress > 0 && progress < 100 && (
                  <div className="mt-3">
                    <div className="h-2 rounded-full bg-beige overflow-hidden">
                      <div className="h-full bg-turquoise transition-all" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="mt-1 text-xs text-ink-soft text-center">Enviando... {progress}%</p>
                  </div>
                )}
              </div>

              {/* form pet */}
              <div className="grid gap-2.5 content-start">
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="Nome do pet"
                    value={form.petName}
                    onChange={(e) => setForm({ ...form, petName: e.target.value })}
                    className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                  />
                  <input
                    placeholder="Raça"
                    value={form.petBreed}
                    onChange={(e) => setForm({ ...form, petBreed: e.target.value })}
                    className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                  />
                </div>
                <input
                  placeholder="Idade"
                  value={form.petAge}
                  onChange={(e) => setForm({ ...form, petAge: e.target.value })}
                  className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                />
                <textarea
                  placeholder="Observações especiais (ex: fundo azul e nome Thor na arte)"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise resize-none"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="Seu nome"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                  />
                  <input
                    placeholder="WhatsApp"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                  />
                </div>
                <input
                  placeholder="E-mail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-2xl bg-cream/60 border border-beige px-4 py-3 text-sm outline-none focus:border-turquoise"
                />

                {error && <p className="text-sm text-red-500">{error}</p>}

                <button
                  disabled={submit.isPending || !file}
                  onClick={() => submit.mutate()}
                  className="mt-1 rounded-full bg-turquoise px-6 py-4 text-base font-semibold text-white shadow-soft hover:bg-turquoise-deep transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submit.isPending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Enviando...
                    </>
                  ) : (
                    "Enviar Foto"
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
