import { useState } from "react";
import { Shirt } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  getWelcomePerk,
  markWelcomePerkUsed,
  PERK_PERCENT,
  PERK_DAYS,
} from "../lib/welcomePerk";
import {
  getSavedJersey,
  saveJersey,
  type SavedJersey,
} from "../lib/memberBenefits";
import LazyImage from "../components/LazyImage";
import MascotBear from "../components/MascotBear";
import {
  ShoppingCart,
  X,
  Check,
  Truck,
  RotateCcw,
  MessageCircle,
  Plus,
  Minus,
  Pencil,
  Info,
  Gift,
} from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { products, players, type Product } from "../data/siteData";

interface CustomPrint {
  name: string;
  number: string;
}

interface CartItem {
  product: Product;
  size: string;
  qty: number;
  custom?: CustomPrint;
}

// Extra charge for printing a name and/or number on a jersey.
// PLACEHOLDER — change this to your real price.
const PERSONALISATION_FEE = 2500;

const unitPrice = (i: CartItem) =>
  i.product.price + (i.custom ? PERSONALISATION_FEE : 0);

const lineKey = (i: Pick<CartItem, "product" | "size" | "custom">) =>
  `${i.product.id}|${i.size}|${i.custom?.name ?? ""}|${i.custom?.number ?? ""}`;

const printLabel = (c: CustomPrint) =>
  [c.name, c.number ? `#${c.number}` : ""].filter(Boolean).join(" ");

const cleanName = (v: string) =>
  v
    .toUpperCase()
    .replace(/[^A-Z0-9 .\-]/g, "")
    .slice(0, 12);
const cleanNumber = (v: string) => v.replace(/\D/g, "").slice(0, 2);

const JERSEY_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// Replace with your real WhatsApp number (country code, no + or spaces)
const WHATSAPP_NUMBER = "2348000000000";

// Only jerseys for now — the other products stay in siteData.ts for later
const allJerseys = products.filter((p) => p.category === "Jerseys");

const isImage = (val: string) => val.startsWith("/") || val.startsWith("http");

const fmt = (n: number) =>
  `₦${n.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// ── Cart Drawer ──────────────────────────────────────────
function CartDrawer({
  cart,
  onClose,
  onUpdateQty,
  onRemove,
  perk,
}: {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  perk: { code: string } | null;
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + unitPrice(item) * item.qty,
    0,
  );
  const discount = perk ? Math.round(subtotal * PERK_PERCENT) / 100 : 0;
  const total = subtotal - discount;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    const lines = cart
      .map(
        (item) =>
          `• ${item.product.name} (${item.size})${item.custom ? ` — Print: ${printLabel(item.custom)}` : ""} x${item.qty} — ${fmt(unitPrice(item) * item.qty)}`,
      )
      .join("\n");
    const perkLine = perk
      ? `\nWelcome perk ${perk.code} (${PERK_PERCENT}% off): -${fmt(discount)}`
      : "";
    const message = `Hi! I'd like to order from Solar Flare Esports:\n\n${lines}\n${perkLine}\nTotal: ${fmt(total)}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
    );

    if (perk) void markWelcomePerkUsed();

    try {
      const stored = Object.entries(localStorage).find(([k]) =>
        k.includes("auth-token"),
      );
      if (stored) {
        const token = JSON.parse(stored[1]).access_token;
        if (token) {
          await fetch(`${import.meta.env.VITE_API_URL}/api/points/award`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ action: "bought_merch" }),
          });
        }
      }
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="flex-1 cursor-pointer"
        style={{ backgroundColor: "#060607" }}
        onClick={onClose}
      />

      <div
        className="w-full max-w-md flex flex-col h-full"
        style={{ backgroundColor: "#0e0e10", borderLeft: "4px solid #FF6A00" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "2px solid #2a2a2e" }}
        >
          <h2 className="font-condensed font-black text-[28px] uppercase text-white">
            Cart{" "}
            {cart.length > 0 && (
              <span style={{ color: "#FF6A00" }}>({cart.length})</span>
            )}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#FF6A00] transition-colors"
            style={{ backgroundColor: "#2a2a2e" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingCart size={48} style={{ color: "#3a3a3f" }} />
              <p className="font-condensed font-black text-[24px] uppercase text-white">
                Your cart is empty
              </p>
              <p className="text-[14px]" style={{ color: "#aaaaaa" }}>
                Add a jersey to get started.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 font-condensed font-black text-[16px] tracking-widest uppercase text-white hover:brightness-110 transition-all"
                style={{ backgroundColor: "#FF6A00" }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {cart.map((item) => (
                <div
                  key={lineKey(item)}
                  className="flex gap-4 p-4"
                  style={{
                    backgroundColor: "#1a1a1d",
                    border: "1px solid #2a2a2e",
                  }}
                >
                  <div
                    className="w-20 h-20 flex items-center justify-center shrink-0 overflow-hidden"
                    style={{ backgroundColor: "#242428" }}
                  >
                    {isImage(item.product.emoji) ? (
                      <img
                        src={item.product.emoji}
                        alt={item.product.name}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <Shirt size={28} color="#3a3a3f" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-condensed font-black text-[17px] uppercase text-white leading-tight">
                      {item.product.name}
                    </p>
                    <p
                      className="text-[13px] mt-0.5"
                      style={{ color: "#aaaaaa" }}
                    >
                      Size: {item.size}
                    </p>
                    {item.custom && (
                      <p
                        className="text-[13px] mt-0.5 font-bold"
                        style={{ color: "#FFB800" }}
                      >
                        Print: {printLabel(item.custom)}
                      </p>
                    )}
                    <p
                      className="font-condensed font-black text-[18px] mt-1"
                      style={{ color: "#FFB800" }}
                    >
                      {fmt(unitPrice(item) * item.qty)}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemove(lineKey(item))}
                      className="text-[12px] font-semibold hover:text-red-400 transition-colors"
                      style={{ color: "#aaaaaa" }}
                    >
                      Remove
                    </button>
                    <div
                      className="flex items-center"
                      style={{
                        border: "2px solid #2a2a2e",
                        backgroundColor: "#242428",
                      }}
                    >
                      <button
                        onClick={() => onUpdateQty(lineKey(item), item.qty - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#FF6A00] transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-[14px] text-white font-bold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(lineKey(item), item.qty + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#FF6A00] transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5" style={{ borderTop: "2px solid #2a2a2e" }}>
            {perk && (
              <div
                className="flex items-center justify-between px-4 py-3 mb-3"
                style={{
                  backgroundColor: "#2a2a2e",
                  borderLeft: "4px solid #FF6A00",
                }}
              >
                <span className="flex items-center gap-2 text-[13px] font-bold text-white">
                  <Gift size={16} color="#FF6A00" /> Welcome perk ·{" "}
                  {PERK_PERCENT}% off
                </span>
                <span
                  className="font-condensed font-black text-[18px]"
                  style={{ color: "#FFB800" }}
                >
                  −{fmt(discount)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between mb-1">
              <span
                className="font-condensed font-black text-[15px] tracking-[0.14em] uppercase"
                style={{ color: "#aaaaaa" }}
              >
                {perk ? "Total" : "Subtotal"}
              </span>
              <span className="font-condensed font-black text-[28px] text-white">
                {fmt(total)}
              </span>
            </div>
            <p className="text-[12px] mb-4" style={{ color: "#aaaaaa" }}>
              Shipping is arranged with you on WhatsApp.
            </p>
            {cart.some((item) => item.custom) && (
              <div
                className="flex gap-3 p-4 mb-4"
                style={{
                  backgroundColor: "#2a2a2e",
                  borderLeft: "4px solid #FFB800",
                }}
              >
                <Info size={18} color="#FFB800" className="shrink-0 mt-0.5" />
                <p className="text-[13px] leading-relaxed text-white">
                  Personalised jerseys are made to order and cannot be returned
                  or exchanged. Please check the size, name and number before
                  you order.
                </p>
              </div>
            )}
            <button
              onClick={handleCheckout}
              className="w-full py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-white hover:brightness-110 transition-all flex items-center justify-center gap-2"
              style={{ backgroundColor: "#FF6A00" }}
            >
              <MessageCircle size={20} /> Order via WhatsApp
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 mt-2 font-condensed font-black text-[15px] tracking-widest uppercase text-white hover:bg-[#242428] transition-colors"
              style={{
                backgroundColor: "#1a1a1d",
                border: "2px solid #2a2a2e",
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Product Modal ────────────────────────────────────────
function ProductModal({
  product: initialProduct,
  presetName,
  kits,
  saved,
  canSave,
  onClose,
  onAddToCart,
}: {
  product: Product;
  presetName?: string;
  kits: Product[];
  saved: SavedJersey | null;
  canSave: boolean;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: string,
    qty: number,
    custom?: CustomPrint,
  ) => void;
}) {
  const [product, setProduct] = useState(initialProduct);
  const [selectedSize, setSelectedSize] = useState(
    saved?.size && JERSEY_SIZES.includes(saved.size) ? saved.size : "M",
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [personalise, setPersonalise] = useState(
    !!presetName || !!(saved?.name || saved?.number),
  );
  const [printName, setPrintName] = useState(
    cleanName(presetName ?? saved?.name ?? ""),
  );
  const [printNumber, setPrintNumber] = useState(
    presetName ? "" : (saved?.number ?? ""),
  );
  const [remember, setRemember] = useState(true);

  const hasPrint =
    personalise && (printName.trim() !== "" || printNumber !== "");
  const needsPrint = personalise && !hasPrint;
  const price = product.price + (hasPrint ? PERSONALISATION_FEE : 0);

  const handleAdd = () => {
    if (needsPrint) return;
    if (canSave && remember) {
      void saveJersey({
        size: selectedSize,
        name: presetName
          ? saved?.name
          : hasPrint
            ? printName.trim()
            : saved?.name,
        number: presetName
          ? saved?.number
          : hasPrint
            ? printNumber
            : saved?.number,
      });
    }
    onAddToCart(
      product,
      selectedSize,
      qty,
      hasPrint ? { name: printName.trim(), number: printNumber } : undefined,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <div
        className="absolute inset-0 cursor-pointer"
        style={{ backgroundColor: "#060607" }}
        onClick={onClose}
      />

      <div
        className="relative w-full max-w-3xl overflow-y-auto max-h-[92vh]"
        style={{
          backgroundColor: "#0e0e10",
          border: "2px solid #2a2a2e",
          borderTop: "4px solid #FF6A00",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center text-white hover:bg-[#FF6A00] transition-colors"
          style={{ backgroundColor: "#2a2a2e" }}
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div
            className="aspect-square flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: "#1a1a1d" }}
          >
            {isImage(product.emoji) ? (
              <img
                src={product.emoji}
                alt={product.name}
                className="w-full h-full object-contain p-8"
              />
            ) : (
              <Shirt size={100} strokeWidth={1.25} color="#3a3a3f" />
            )}

            {product.badge && (
              <div
                className="absolute top-0 left-0 font-condensed font-black text-[14px] tracking-[0.14em] uppercase px-4 py-2"
                style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
              >
                {product.badge}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 md:p-8 flex flex-col gap-6">
            <div>
              <p
                className="font-condensed font-black text-[13px] tracking-[0.2em] uppercase mb-2"
                style={{ color: "#FF6A00" }}
              >
                {product.category}
              </p>
              <h2 className="font-condensed font-black text-[34px] uppercase leading-tight text-white">
                {product.name}
              </h2>
              <p
                className="font-condensed font-black text-[26px] md:text-[38px] mt-2 leading-none"
                style={{ color: "#FFB800" }}
              >
                {fmt(price)}
              </p>
            </div>

            {/* Kit */}
            {kits.length > 1 && (
              <div>
                <p
                  className="font-condensed font-black text-[14px] tracking-[0.14em] uppercase mb-3"
                  style={{ color: "#aaaaaa" }}
                >
                  Kit
                </p>
                <div className="flex flex-wrap gap-2">
                  {kits.map((p) => {
                    const on = p.id === product.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setProduct(p)}
                        className="px-4 py-2 font-condensed font-black text-[14px] tracking-[0.08em] uppercase transition-colors duration-150 text-left"
                        style={{
                          backgroundColor: on ? "#FF6A00" : "#1a1a1d",
                          color: on ? "#0e0e10" : "#FFFFFF",
                          border: on
                            ? "2px solid #FF6A00"
                            : "2px solid #3a3a3f",
                        }}
                      >
                        {p.name.replace("Pro Flare Kit ", "")}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size */}
            <div>
              <p
                className="font-condensed font-black text-[14px] tracking-[0.14em] uppercase mb-3"
                style={{ color: "#aaaaaa" }}
              >
                Size: <span className="text-white">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {JERSEY_SIZES.map((size) => {
                  const on = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className="min-w-12 px-4 py-2 font-condensed font-black text-[16px] tracking-[0.08em] uppercase transition-colors duration-150"
                      style={{
                        backgroundColor: on ? "#FF6A00" : "#1a1a1d",
                        color: on ? "#0e0e10" : "#FFFFFF",
                        border: on ? "2px solid #FF6A00" : "2px solid #3a3a3f",
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personalise */}
            <div>
              <button
                type="button"
                onClick={() => setPersonalise(!personalise)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 font-condensed font-black text-[16px] tracking-widest uppercase transition-colors duration-150"
                style={{
                  backgroundColor: personalise ? "#FF6A00" : "#1a1a1d",
                  color: personalise ? "#0e0e10" : "#FFFFFF",
                  border: personalise
                    ? "2px solid #FF6A00"
                    : "2px solid #3a3a3f",
                }}
              >
                <span className="flex items-center gap-2">
                  <Pencil size={16} /> Personalise this jersey
                </span>
                <span>+{fmt(PERSONALISATION_FEE)}</span>
              </button>

              {personalise && (
                <div
                  className="mt-3 p-4 flex flex-col gap-4"
                  style={{
                    backgroundColor: "#1a1a1d",
                    border: "2px solid #2a2a2e",
                  }}
                >
                  <div>
                    <p
                      className="font-condensed font-black text-[13px] tracking-[0.14em] uppercase mb-2"
                      style={{ color: "#aaaaaa" }}
                    >
                      Pick a player
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {players.map((p) => {
                        const on = printName === cleanName(p.alias);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setPrintName(cleanName(p.alias))}
                            className="px-2.5 py-1 font-condensed font-black text-[13px] tracking-[0.06em] uppercase transition-colors duration-150"
                            style={{
                              backgroundColor: on ? "#FF6A00" : "#0e0e10",
                              color: on ? "#0e0e10" : "#FFFFFF",
                              border: on
                                ? "2px solid #FF6A00"
                                : "2px solid #3a3a3f",
                            }}
                          >
                            {p.alias}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr_90px] gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span
                        className="font-condensed font-black text-[13px] tracking-[0.14em] uppercase"
                        style={{ color: "#aaaaaa" }}
                      >
                        Name (max 12)
                      </span>
                      <input
                        value={printName}
                        onChange={(e) =>
                          setPrintName(cleanName(e.target.value))
                        }
                        placeholder="YOUR NAME"
                        className="w-full px-3 py-2.5 text-white text-[15px] font-bold outline-none placeholder:text-[#777777] focus:border-[#FF6A00]"
                        style={{
                          backgroundColor: "#0e0e10",
                          border: "2px solid #3a3a3f",
                        }}
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span
                        className="font-condensed font-black text-[13px] tracking-[0.14em] uppercase"
                        style={{ color: "#aaaaaa" }}
                      >
                        Number
                      </span>
                      <input
                        value={printNumber}
                        onChange={(e) =>
                          setPrintNumber(cleanNumber(e.target.value))
                        }
                        inputMode="numeric"
                        placeholder="10"
                        className="w-full px-3 py-2.5 text-white text-[15px] font-bold text-center outline-none placeholder:text-[#777777] focus:border-[#FF6A00]"
                        style={{
                          backgroundColor: "#0e0e10",
                          border: "2px solid #3a3a3f",
                        }}
                      />
                    </label>
                  </div>

                  {/* Back-of-jersey preview */}
                  <div
                    className="py-5 flex flex-col items-center justify-center"
                    style={{
                      backgroundColor: product.colors[0] ?? "#141416",
                      border: "2px solid #3a3a3f",
                    }}
                  >
                    <span
                      className="font-condensed font-black uppercase tracking-[0.12em] leading-none"
                      style={{
                        fontSize: "22px",
                        color:
                          product.colors[0] === "#F5F5F0"
                            ? "#0e0e10"
                            : "#FFFFFF",
                      }}
                    >
                      {printName || "NAME"}
                    </span>
                    <span
                      className="font-condensed font-black leading-none mt-1"
                      style={{
                        fontSize: "72px",
                        color:
                          product.colors[0] === "#F5F5F0"
                            ? "#FF6A00"
                            : "#FFB800",
                      }}
                    >
                      {printNumber || "00"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Qty */}
            <div>
              <p
                className="font-condensed font-black text-[14px] tracking-[0.14em] uppercase mb-3"
                style={{ color: "#aaaaaa" }}
              >
                Quantity
              </p>
              <div
                className="flex items-center w-fit"
                style={{
                  border: "2px solid #3a3a3f",
                  backgroundColor: "#1a1a1d",
                }}
              >
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 flex items-center justify-center text-white hover:text-[#FF6A00] transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center text-[16px] text-white font-bold">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-11 flex items-center justify-center text-white hover:text-[#FF6A00] transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {canSave && (
              <label
                className="flex items-center gap-3 cursor-pointer text-[14px] -mb-2"
                style={{ color: "#aaaaaa" }}
              >
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-[#FF6A00]"
                />
                Remember my size and details for next time
              </label>
            )}

            {/* Add to cart */}
            <button
              onClick={handleAdd}
              className="w-full py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-white transition-colors duration-200 flex items-center justify-center gap-2"
              disabled={needsPrint}
              style={{
                backgroundColor: added ? "#16a34a" : "#FF6A00",
                opacity: needsPrint ? 0.5 : 1,
                cursor: needsPrint ? "not-allowed" : "pointer",
              }}
            >
              {needsPrint ? (
                "Enter a name or number"
              ) : added ? (
                <>
                  <Check size={20} /> Added to Cart
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Product Card ─────────────────────────────────────────
function ProductCard({
  product,
  onAddToCart,
  onOpenModal,
}: {
  product: Product;
  onAddToCart: (product: Product, size: string, qty: number) => void;
  onOpenModal: (product: Product) => void;
}) {
  const [hovered, setHovered] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, "M", 1);
  };

  return (
    <div
      className="relative group cursor-pointer transition-colors duration-200"
      style={{
        border: "1px solid #e2e2de",
        backgroundColor: hovered ? "#fff4ea" : "#ffffff",
        borderBottom: hovered ? "4px solid #FF6A00" : "4px solid #d6d6d1",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpenModal(product)}
    >
      {/* Image area */}
      <div
        className="relative aspect-square flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: "#242428" }}
      >
        {isImage(product.emoji) ? (
          <img
            src={product.emoji}
            alt={product.name}
            className="w-full h-full object-contain p-6 transition-transform duration-500"
            style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
          />
        ) : (
          <Shirt size={90} strokeWidth={1.25} color="#3a3a3f" />
        )}

        {product.badge && (
          <div
            className="absolute top-0 left-0 font-condensed font-black text-[13px] tracking-[0.14em] uppercase px-3 py-1.5"
            style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
          >
            {product.badge}
          </div>
        )}

        {/* Quick add */}
        <button
          onClick={handleQuickAdd}
          className="absolute inset-x-0 bottom-0 text-[#0e0e10] font-condensed font-black text-[16px] tracking-widest uppercase text-center py-3 transition-transform duration-300"
          style={{
            backgroundColor: "#FF6A00",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
          }}
        >
          + Quick Add (M)
        </button>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-condensed font-black text-[24px] uppercase leading-tight text-[#0e0e10] mb-3">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p
            className="font-condensed font-black text-[26px]"
            style={{ color: "#C24E00" }}
          >
            {fmt(product.price)}
          </p>
          <span
            className="font-condensed font-black text-[15px] tracking-widest uppercase"
            style={{ color: "#C24E00" }}
          >
            View →
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────
export default function ShopPage() {
  const { user } = useAuth();
  const welcome = getWelcomePerk(user);
  const perk = welcome?.status === "active" ? { code: welcome.code } : null;
  const saved = getSavedJersey(user);

  // Early access: products with a future `publicFrom` date are only visible to signed-in fans
  const nowMs = Date.now();
  const isEarly = (p: Product) =>
    !!p.publicFrom && Date.parse(p.publicFrom) > nowMs;
  const shopProducts = allJerseys
    .filter((p) => !isEarly(p) || !!user)
    .map((p) => (isEarly(p) ? { ...p, badge: "Early Access" } : p));
  const upcomingDrop = !user && allJerseys.some(isEarly);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modal, setModal] = useState<{
    product: Product;
    presetName?: string;
  } | null>(() => {
    // /shop?player=mactech opens that player's personalised jersey
    const id = new URLSearchParams(window.location.search).get("player");
    const p = players.find((x) => x.id === id);
    return p && shopProducts[0]
      ? { product: shopProducts[0], presetName: p.alias }
      : null;
  });
  const [addedMsg, setAddedMsg] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + unitPrice(item) * item.qty,
    0,
  );

  const addToCart = (
    product: Product,
    size: string,
    qty: number,
    custom?: CustomPrint,
  ) => {
    const incoming = { product, size, qty, custom };
    setCart((prev) => {
      const key = lineKey(incoming);
      const existing = prev.find((i) => lineKey(i) === key);
      if (existing) {
        return prev.map((i) =>
          lineKey(i) === key ? { ...i, qty: i.qty + qty } : i,
        );
      }
      return [...prev, incoming];
    });
    setAddedMsg(`${product.name} added!`);
    setTimeout(() => setAddedMsg(""), 2500);
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((i) => lineKey(i) !== key));
  };

  const updateQty = (key: string, qty: number) => {
    if (qty < 1) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (lineKey(i) === key ? { ...i, qty } : i)),
    );
  };

  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url="/shop"
        title="Official Jerseys"
        description="Official Solar Flare Esports jerseys. Rep the flare."
      />

      <PageHero
        eyebrow="Official Store"
        title="Jerseys"
        subtitle="Rep the flare. The official Solar Flare Pro Flare Kit 2026."
      />

      {/* Sticky bar */}
      <div
        className="sticky top-17 z-40 px-6 md:px-12 py-3 flex items-center justify-between"
        style={{
          backgroundColor: "#0e0e10",
          borderBottom: "2px solid #2a2a2e",
        }}
      >
        <p
          className="font-condensed font-black text-[16px] tracking-[0.14em] uppercase"
          style={{ color: "#aaaaaa" }}
        >
          Pro Flare Kit 2026 · {shopProducts.length} Jerseys
        </p>

        <button
          onClick={() => setCartOpen(true)}
          className="relative flex items-center gap-2 px-4 py-2 hover:border-[#FF6A00] transition-colors duration-200"
          style={{ backgroundColor: "#1a1a1d", border: "2px solid #3a3a3f" }}
        >
          <ShoppingCart size={18} className="text-white" />
          <span className="font-condensed font-black text-[15px] tracking-[0.08em] uppercase text-white hidden sm:block">
            Cart
          </span>
          {cartCount > 0 && (
            <span
              className="w-5 h-5 text-[11px] font-black flex items-center justify-center rounded-full"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
            >
              {cartCount}
            </span>
          )}
          {cartCount > 0 && (
            <span
              className="font-condensed font-black text-[15px] hidden md:block"
              style={{ color: "#FFB800" }}
            >
              {fmt(cartTotal)}
            </span>
          )}
        </button>
      </div>

      {/* Toast */}
      {addedMsg && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 flex items-center gap-2 font-condensed font-black text-[16px] tracking-[0.08em] uppercase text-white"
          style={{ backgroundColor: "#16a34a" }}
        >
          <Check size={18} /> {addedMsg}
        </div>
      )}

      {/* Products */}
      <section
        style={{ backgroundColor: "#f4f4f2", borderTop: "4px solid #FF6A00" }}
      >
        <div className="max-w-275 mx-auto px-6 md:px-12 py-12">
          {(perk || !user) && (
            <div
              className="max-w-3xl mx-auto mb-6 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e2de",
                borderLeft: "6px solid #FF6A00",
                borderRadius: "12px",
              }}
            >
              <div className="flex items-start gap-3">
                <Gift size={24} color="#C24E00" className="shrink-0 mt-0.5" />
                <div>
                  <p className="font-condensed font-black text-[20px] uppercase leading-tight text-[#0e0e10]">
                    {perk
                      ? `Your welcome perk: ${PERK_PERCENT}% off`
                      : `Sign up and get ${PERK_PERCENT}% off`}
                  </p>
                  <p className="text-[14px] mt-1" style={{ color: "#4a4a4f" }}>
                    {perk && welcome
                      ? `Applied automatically at checkout. One use only, expires in ${welcome.daysLeft} ${welcome.daysLeft === 1 ? "day" : "days"}.`
                      : upcomingDrop
                        ? `A new drop is coming. Account holders get early access, plus ${PERK_PERCENT}% off their first order (one use, ${PERK_DAYS} days) and saved jersey details.`
                        : `Create an account for ${PERK_PERCENT}% off your first order (one use, ${PERK_DAYS} days), early access to new drops and saved jersey details.`}
                  </p>
                </div>
              </div>
              {!user && (
                <Link
                  to="/signup"
                  className="shrink-0 px-6 py-3 font-condensed font-black text-[15px] tracking-widest uppercase text-[#0e0e10] hover:brightness-110 transition-all"
                  style={{ backgroundColor: "#FF6A00", borderRadius: "10px" }}
                >
                  Create Account
                </Link>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
            {shopProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onOpenModal={(p) => setModal({ product: p })}
              />
            ))}
          </div>

          {shopProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="font-condensed font-black text-[24px] md:text-[36px] uppercase text-[#0e0e10]">
                Jerseys coming soon
              </p>
            </div>
          )}

          {/* Player jerseys */}
          <div
            className="mt-24 pt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center"
            style={{ borderTop: "2px solid #d6d6d1" }}
          >
            <div className="grid grid-cols-3 gap-3">
              {players.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="overflow-hidden"
                  style={{
                    aspectRatio: "3/4",
                    backgroundColor: "#222226",
                    borderRadius: "16px",
                  }}
                >
                  <LazyImage
                    src={p.image}
                    alt={p.alias}
                    fallback={p.alias.charAt(0)}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <div>
              <h2
                className="font-condensed font-black uppercase leading-none mb-5"
                style={{ fontSize: "clamp(29px, 5vw, 56px)", color: "#0e0e10" }}
              >
                Support your favourite player
              </h2>
              <p
                className="text-[17px] leading-relaxed mb-8 max-w-md"
                style={{ color: "#4a4a4f" }}
              >
                Choose your kit and have it printed with your favourite player's
                name or your own nickname.
              </p>
              <button
                onClick={() =>
                  shopProducts[0] && setModal({ product: shopProducts[0] })
                }
                className="cursor-pointer font-condensed font-black text-[16px] tracking-widest uppercase px-8 py-4 transition-colors duration-200 hover:bg-[#FF6A00]"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#0e0e10",
                  border: "2px solid #0e0e10",
                  borderLeft: "6px solid #FF6A00",
                  borderRadius: "10px",
                }}
              >
                My personalised jersey
              </button>
            </div>
          </div>

          {/* Mascot */}
          <div
            className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 items-center p-6 md:p-10"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e2de",
              borderTop: "4px solid #FF6A00",
            }}
          >
            <div className="order-2 md:order-1">
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
                style={{ color: "#C24E00" }}
              >
                Our Mascot
              </p>
              <h2
                className="font-condensed font-black uppercase leading-[0.92] mb-4"
                style={{ fontSize: "clamp(29px, 6vw, 64px)", color: "#0e0e10" }}
              >
                Meet the
                <br />
                Flare Bear
              </h2>
              <p
                className="text-[16px] leading-relaxed max-w-md"
                style={{ color: "#4a4a4f" }}
              >
                Flame for a head, a Solar Flare jersey on his back and a big
                grin on his face. Give him a spin.
              </p>
            </div>
            <div
              className="order-1 md:order-2"
              style={{
                backgroundColor: "#f4f4f2",
                borderRadius: "12px",
                padding: "8px",
              }}
            >
              <MascotBear height={420} />
            </div>
          </div>
        </div>
      </section>

      {/* How ordering works */}
      <section
        style={{ backgroundColor: "#141416", borderTop: "4px solid #FF6A00" }}
      >
        <div className="max-w-275 mx-auto px-6 md:px-12 py-14">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            How It Works
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-white mb-10"
            style={{ fontSize: "clamp(26px, 5vw, 56px)" }}
          >
            Order in 3 Steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                icon: <ShoppingCart size={28} />,
                title: "Pick your jersey",
                text: "Choose a jersey and your size, then add it to your cart.",
              },
              {
                icon: <MessageCircle size={28} />,
                title: "Order on WhatsApp",
                text: "We send your order to us on WhatsApp so we can confirm sizing and delivery.",
              },
              {
                icon: <Truck size={28} />,
                title: "Get it delivered",
                text: "Free shipping on orders over ₦100,000. Unworn items can be returned within 14 days.",
              },
            ].map((step, i) => (
              <div
                key={step.title}
                className="p-7 flex flex-col gap-4"
                style={{
                  backgroundColor: "#1a1a1d",
                  borderLeft: "5px solid #FF6A00",
                }}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "#FF6A00" }}>{step.icon}</span>
                  <span
                    className="font-condensed font-black text-[27px] md:text-[40px] leading-none"
                    style={{ color: "#2a2a2e" }}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-condensed font-black text-[26px] uppercase text-white leading-tight">
                  {step.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed"
                  style={{ color: "#aaaaaa" }}
                >
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div
            className="flex items-center gap-2 mt-8"
            style={{ color: "#aaaaaa" }}
          >
            <RotateCcw size={16} />
            <p className="text-[13px]">
              Questions about sizing or delivery?{" "}
              <Link
                to="/contact"
                className="underline hover:text-white transition-colors"
              >
                Contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          perk={perk}
        />
      )}

      {modal && (
        <ProductModal
          key={`${modal.product.id}-${modal.presetName ?? ""}`}
          product={modal.product}
          presetName={modal.presetName}
          kits={shopProducts}
          saved={saved}
          canSave={!!user}
          onClose={() => setModal(null)}
          onAddToCart={(product, size, qty, custom) => {
            addToCart(product, size, qty, custom);
            setModal(null);
          }}
        />
      )}
    </div>
  );
}
