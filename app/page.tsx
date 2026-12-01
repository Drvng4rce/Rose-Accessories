"use client";

import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Pearl Beaded Bag",
    category: "Bags",
    price: 35000,
    image:
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
    description: "Elegant pearl beaded bag perfect for special occasions.",
  },
  {
    id: 2,
    name: "Gold Layered Necklace",
    category: "Necklaces",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
    description: "A beautiful layered necklace with a timeless finish.",
  },
  {
    id: 3,
    name: "Feminine Gold Ring",
    category: "Rings",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
    description: "Simple and elegant ring designed for everyday beauty.",
  },
  {
    id: 4,
    name: "Pearl Beaded Necklace",
    category: "Necklaces",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80",
    description: "Classic pearl necklace with a feminine luxury look.",
  },
  {
    id: 5,
    name: "Crystal Bracelet",
    category: "Bracelets",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
    description: "Delicate crystal bracelet for a polished appearance.",
  },
  {
    id: 6,
    name: "Luxury Mini Bag",
    category: "Bags",
    price: 28000,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
    description: "Chic mini bag that adds elegance to any outfit.",
  },
  {
    id: 7,
    name: "Statement Earrings",
    category: "Earrings",
    price: 14000,
    image:
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80",
    description: "Bold statement earrings designed to complete your look.",
  },
  {
    id: 8,
    name: "Gold Charm Bracelet",
    category: "Bracelets",
    price: 19500,
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80",
    description: "Beautiful charm bracelet with a refined golden finish.",
  },
];

const categories = [
  "All",
  "Bags",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Earrings",
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const formatPrice = (price: number) => {
    return "NGN " + price.toLocaleString();
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const addToCart = (product: Product) => {
    setCart((currentCart) => currentCart.concat(product));
  };

  const removeFromCart = (index: number) => {
    setCart((currentCart) => {
      return currentCart.filter((_, itemIndex) => itemIndex !== index);
    });
  };

  const cartTotal = cart.reduce((total, item) => {
    return total + item.price;
  }, 0);

  const orderOnWhatsApp = () => {
    if (cart.length === 0) {
      return;
    }

    const items = cart
      .map((item, index) => {
        return (
          String(index + 1) +
          ". " +
          item.name +
          " - " +
          formatPrice(item.price)
        );
      })
      .join("\n");

    const message =
      "Hello Rose Accessories! I would like to place an order.\n\n" +
      items +
      "\n\nTotal: " +
      formatPrice(cartTotal);

    const whatsappUrl =
      "https://wa.me/2348000000000?text=" +
      encodeURIComponent(message);

    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#fffafb] text-gray-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-pink-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b76e79] text-lg font-bold text-white">
              R
            </div>

            <div>
              <p className="text-lg font-bold tracking-wide text-[#8f4d58]">
                ROSE
              </p>
              <p className="-mt-1 text-[10px] tracking-[0.35em] text-gray-500">
                ACCESSORIES
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="text-sm font-medium text-gray-700 transition hover:text-[#b76e79]"
            >
              Home
            </a>

            <a
              href="#shop"
              className="text-sm font-medium text-gray-700 transition hover:text-[#b76e79]"
            >
              Shop
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-gray-700 transition hover:text-[#b76e79]"
            >
              About
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-gray-700 transition hover:text-[#b76e79]"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className="relative rounded-full border border-pink-100 bg-[#fff7f9] px-4 py-2 text-sm font-semibold text-[#9d5662] transition hover:bg-[#b76e79] hover:text-white"
            >
              Cart

              {cart.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b76e79] px-1 text-[10px] font-bold text-white">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg border border-pink-100 px-3 py-2 md:hidden"
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-pink-100 bg-white px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700"
              >
                Home
              </a>

              <a
                href="#shop"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700"
              >
                Shop
              </a>

              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700"
              >
                About
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#fff7f9] via-white to-[#fdecef]"
      >
        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-[0.25em] text-[#b76e79] shadow-sm">
              ELEGANCE • BEAUTY • STYLE
            </span>

            <h1 className="max-w-2xl text-5xl font-black leading-[0.95] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Accessories
              <span className="block text-[#b76e79]">made to shine.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              Discover beautiful bags, necklaces, rings, bracelets, earrings
              and other elegant accessories designed to add the perfect touch
              to your outfit.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#shop"
                className="rounded-full bg-[#b76e79] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-100 transition hover:-translate-y-0.5 hover:bg-[#9d5964]"
              >
                Shop Collection
              </a>

              <a
                href="#about"
                className="rounded-full border border-pink-200 bg-white px-7 py-3.5 text-sm font-bold text-[#9d5964] transition hover:bg-[#fff2f5]"
              >
                Discover Rose
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="text-2xl font-black text-gray-900">100+</p>
                <p className="text-xs text-gray-500">Beautiful pieces</p>
              </div>

              <div>
                <p className="text-2xl font-black text-gray-900">Premium</p>
                <p className="text-xs text-gray-500">Quality selection</p>
              </div>

              <div>
                <p className="text-2xl font-black text-gray-900">Fast</p>
                <p className="text-xs text-gray-500">Order delivery</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-pink-200/40 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-rose-200/40 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85"
                alt="Rose Accessories jewelry"
                className="h-[500px] w-full object-cover sm:h-[600px]"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-5 shadow-lg backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b76e79]">
                  Rose Accessories
                </p>

                <p className="mt-1 text-lg font-bold text-gray-900">
                  Your style. Your statement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP */}
      <section id="shop" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#b76e79]">
              SHOP COLLECTION
            </p>

            <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
              Find your perfect piece.
            </h2>

            <p className="mt-3 max-w-xl text-gray-600">
              Explore our collection of carefully selected accessories.
            </p>
          </div>

          <div className="w-full lg:max-w-sm">
            <div className="flex items-center rounded-full border border-pink-100 bg-white px-4 py-3 shadow-sm">
              <span className="mr-3 text-gray-400">⌕</span>

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search accessories..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "rounded-full bg-[#b76e79] px-5 py-2.5 text-sm font-medium text-white shadow-md"
                  : "rounded-full border border-pink-100 bg-[#fff8fa] px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:border-[#b76e79] hover:text-[#b76e79]"
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden bg-[#fff5f7]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#b76e79] backdrop-blur">
                    {product.category}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 min-h-10 text-sm leading-5 text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-black text-[#9d5662]">
                        {formatPrice(product.price)}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="rounded-full bg-[#b76e79] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#944f5a]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-pink-200 bg-white px-6 py-16 text-center">
            <p className="text-lg font-bold text-gray-900">
              No accessories found.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Try another search or category.
            </p>
          </div>
        )}
      </section>

      {/* PROMO SECTION */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-[#8f4d58]">
          <div className="grid items-center gap-8 px-7 py-12 sm:px-12 lg:grid-cols-2 lg:px-16">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-pink-200">
                THE ROSE TOUCH
              </p>

              <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                Beautiful details make unforgettable looks.
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-pink-100">
                Whether you are dressing for a special event or simply want
                something beautiful for everyday wear, Rose Accessories has
                something for you.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <p className="text-3xl">♡</p>
                <p className="mt-3 font-bold text-white">Elegant</p>
                <p className="mt-1 text-xs text-pink-100">
                  Pieces selected with style in mind.
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <p className="text-3xl">✦</p>
                <p className="mt-3 font-bold text-white">Unique</p>
                <p className="mt-1 text-xs text-pink-100">
                  Accessories that help you stand out.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-pink-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#b76e79]">
              ABOUT ROSE
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight text-gray-900">
              Accessories that express who you are.
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Rose Accessories is focused on bringing beautiful and stylish
              accessories together in one place. From elegant jewelry to
              statement bags, every piece is selected to help you complete
              your look with confidence.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              We believe accessories should not simply match an outfit. They
              should add personality, confidence and a little extra sparkle.
            </p>

            <a
              href="#shop"
              className="mt-7 inline-flex rounded-full bg-[#b76e79] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#944f5a]"
            >
              Explore Products
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"
              alt="Jewelry collection"
              className="h-72 w-full rounded-3xl object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=80"
              alt="Pearl accessories"
              className="mt-10 h-72 w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="rounded-[2rem] bg-[#fff1f4] px-6 py-12 sm:px-10 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-[#b76e79]">
                GET IN TOUCH
              </p>

              <h2 className="mt-3 text-4xl font-black text-gray-900">
                Ready to find your next favourite accessory?
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-gray-600">
                Browse our collection, add your favourites to your cart and
                contact us to complete your order.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://wa.me/2348000000000"
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#b76e79]">
                  WhatsApp
                </p>

                <p className="mt-1 font-bold text-gray-900">
                  Chat with Rose Accessories
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Click to start an order or enquiry.
                </p>
              </a>

              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-[#b76e79]">
                  Business Hours
                </p>

                <p className="mt-1 font-bold text-gray-900">
                  Monday - Saturday
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  9:00 AM - 6:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#211619] px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-black tracking-wide">ROSE</p>

            <p className="text-[10px] tracking-[0.35em] text-pink-300">
              ACCESSORIES
            </p>

            <p className="mt-3 text-xs text-gray-400">
              Elegance in every detail.
            </p>
          </div>

          <div className="text-xs text-gray-500">
            © 2026 Rose Accessories. All rights reserved.
          </div>
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100]">
          <button
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-pink-100 px-6 py-5">
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-[#b76e79]">
                  YOUR BAG
                </p>

                <h2 className="mt-1 text-2xl font-black text-gray-900">
                  Shopping Cart
                </h2>
              </div>

              <button
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-gray-100 px-3 py-2 text-sm font-bold text-gray-600 hover:bg-gray-200"
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex min-h-[400px] items-center justify-center px-6 text-center">
                <div>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1f4] text-2xl">
                    ♡
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    Your cart is empty
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Add something beautiful to your cart.
                  </p>

                  <button
                    onClick={() => {
                      setCartOpen(false);
                      document
                        .getElementById("shop")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-5 rounded-full bg-[#b76e79] px-5 py-3 text-sm font-bold text-white"
                  >
                    Start Shopping
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[calc(100%-90px)] flex-col">
                <div className="flex-1 px-6 py-6">
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div
                        key={item.id + "-" + index}
                        className="flex gap-4 rounded-2xl border border-pink-100 p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 rounded-xl object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-gray-900">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-[#b76e79]">
                            {formatPrice(item.price)}
                          </p>

                          <button
                            onClick={() => removeFromCart(index)}
                            className="mt-2 text-xs font-semibold text-red-500 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-pink-100 bg-[#fffafb] p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">
                      Total
                    </span>

                    <span className="text-xl font-black text-[#9d5662]">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>

                  <button
                    onClick={orderOnWhatsApp}
                    className="mt-5 w-full rounded-full bg-[#b76e79] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#944f5a]"
                  >
                    Order on WhatsApp
                  </button>

                  <button
                    onClick={() => setCart([])}
                    className="mt-3 w-full rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-white"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}