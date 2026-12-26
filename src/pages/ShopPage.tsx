import { useState } from "react";
import { Shirt } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  X,
  Check,
  Truck,
  RotateCcw,
  MessageCircle,
  Plus,
  Minus,
} from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { products, type Product } from "../data/siteData";

interface CartItem {
  product: Product;
  size: string;
  qty: number;
}

const JERSEY_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// Replace with your real WhatsApp number (country code, no + or spaces)
const WHATSAPP_NUMBER = "2348000000000";

// Only jerseys for now — the other products stay in siteData.ts for later
const shopProducts = products.filter((p) => p.category === "Jerseys");

const isImage = (val: string) => val.startsWith("/") || val.startsWith("http");

const fmt = (n: number) =>
  `₦${n.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// ── Cart Drawer ──────────────────────────────────────────
function CartDrawer({
  cart,
  onClose,
  onUpdateQty,
  onRemove,
}: {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, qty: number) => void;
  onRemove: (productId: string, size: string) => void;
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    const lines = cart
      .map(
        (item) =>
          `• ${item.product.name} (${item.size}) x${item.qty} — ${fmt(item.product.price * item.qty)}`,
      )
      .join("\n");
    const message = `Hi! I'd like to order from Solar Flare Esports:\n\n${lines}\n\nTotal: ${fmt(total)}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
    );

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
                  key={`${item.product.id}-${item.size}`}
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
                    <p
                      className="font-condensed font-black text-[18px] mt-1"
                      style={{ color: "#FFB800" }}
                    >
                      {fmt(item.product.price * item.qty)}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemove(item.product.id, item.size)}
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
                        onClick={() =>
                          onUpdateQty(item.product.id, item.size, item.qty - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#FF6A00] transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-[14px] text-white font-bold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQty(item.product.id, item.size, item.qty + 1)
                        }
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
            <div className="flex items-center justify-between mb-1">
              <span
                className="font-condensed font-black text-[15px] tracking-[0.14em] uppercase"
                style={{ color: "#aaaaaa" }}
              >
                Subtotal
              </span>
              <span className="font-condensed font-black text-[28px] text-white">
                {fmt(total)}
              </span>
            </div>
            <p className="text-[12px] mb-4" style={{ color: "#aaaaaa" }}>
              Shipping is arranged with you on WhatsApp.
            </p>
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
  product,
  onClose,
  onAddToCart,
}: {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, qty: number) => void;
}) {
  const [selectedSize, setSelectedSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, qty);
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
                className="font-condensed font-black text-[38px] mt-2 leading-none"
                style={{ color: "#FFB800" }}
              >
                {fmt(product.price)}
              </p>
            </div>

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

            {/* Add to cart */}
            <button
              onClick={handleAdd}
              className="w-full py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-white transition-colors duration-200 flex items-center justify-center gap-2"
              style={{ backgroundColor: added ? "#16a34a" : "#FF6A00" }}
            >
              {added ? (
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
        backgroundColor: hovered ? "#222226" : "#1a1a1d",
        borderBottom: hovered ? "4px solid #FF6A00" : "4px solid #2a2a2e",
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
          className="absolute inset-x-0 bottom-0 text-white font-condensed font-black text-[16px] tracking-widest uppercase text-center py-3 transition-transform duration-300"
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
        <h3 className="font-condensed font-black text-[24px] uppercase leading-tight text-white mb-3">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p
            className="font-condensed font-black text-[26px]"
            style={{ color: "#FFB800" }}
          >
            {fmt(product.price)}
          </p>
          <span
            className="font-condensed font-black text-[15px] tracking-widest uppercase"
            style={{ color: "#FF6A00" }}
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
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [addedMsg, setAddedMsg] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const addToCart = (product: Product, size: string, qty: number) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === size,
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, qty: i.qty + qty }
            : i,
        );
      }
      return [...prev, { product, size, qty }];
    });
    setAddedMsg(`${product.name} added!`);
    setTimeout(() => setAddedMsg(""), 2500);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size)),
    );
  };

  const updateQty = (productId: string, size: string, qty: number) => {
    if (qty < 1) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.size === size ? { ...i, qty } : i,
      ),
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
      <section className="max-w-275 mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {shopProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onOpenModal={setModalProduct}
            />
          ))}
        </div>

        {shopProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="font-condensed font-black text-[36px] uppercase text-white">
              Jerseys coming soon
            </p>
          </div>
        )}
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
            style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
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
                    className="font-condensed font-black text-[40px] leading-none"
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
        />
      )}

      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onAddToCart={(product, size, qty) => {
            addToCart(product, size, qty);
            setModalProduct(null);
          }}
        />
      )}
    </div>
  );
}
