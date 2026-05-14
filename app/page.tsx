"use client";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { useState } from "react";

export default function Home() {
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState("");

  async function handleNotify() {
    if (!number || number.length !== 11 || !/^\d+$/.test(number)) {
      setError("সঠিক মোবাইল নাম্বার দিন।");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/v1/subscriber", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number }),
      });
      if (res.ok) {
        setNumber("");
        setToast(true);
        setTimeout(() => setToast(false), 4000);
      } else {
        setError("কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।");
      }
    } catch {
      setError("সার্ভারে সংযোগ করা যাচ্ছে না।");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center"
      style={{ background: "#1a0008" }}>

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 left-1/2 z-50 px-6 py-4 rounded-xl text-sm font-semibold shadow-lg"
          style={{
            transform: "translateX(-50%)",
            background: "#D4AF37",
            color: "#1a0008",
            minWidth: "320px",
          }}>
          ✦ Thank you for visiting our website!
        </div>
      )}

      {/* Badge */}
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-5 py-2 rounded-full border mb-6"
        style={{ color: "#D4AF37", background: "rgba(212,175,55,0.1)", borderColor: "rgba(212,175,55,0.35)" }}>
        ✦ Coming Soon
      </span>

      {/* Logo */}
      <div className="mb-5">
        <Image src="/gulbahar_logo.jpg" alt="Gulbahar Jewellery" width={120} height={120}
          className="rounded-full"
          style={{ border: "2px solid rgba(212,175,55,0.5)", boxShadow: "0 0 30px rgba(139,0,30,0.6)" }} />
      </div>

      <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "rgba(212,175,55,0.55)" }}>
        gulbahar.halima.com.bd
      </p>

      {/* Typing Headline */}
      <div className="text-4xl font-extrabold mb-4 min-h-[56px]"
        style={{ color: "#D4AF37", letterSpacing: "2px" }}>
        <TypeAnimation
          sequence={["গুলবাহার গহনা", 2500, "", 400]}
          wrapper="span"
          speed={30}
          repeat={Infinity}
          cursor={true}
        />
      </div>

      <p className="text-sm leading-relaxed max-w-sm mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>
        হাতে তৈরি অসাধারণ গহনার এক অনন্য সংগ্রহ আসছে। আমাদের সাথে যুক্ত থাকতে মোবাইল নাম্বার দিয়ে সাথে থাকুন।
      </p>

      <p className="mb-5" style={{ color: "rgba(212,175,55,0.5)", letterSpacing: "8px" }}>✦ ❖ ✦</p>

      {/* Email */}
      <div className="flex w-full max-w-md rounded-xl overflow-hidden mb-2"
        style={{ border: "1px solid rgba(212,175,55,0.35)" }}>
        <input
          type="tel"
          placeholder="আপনার ফোন নাম্বার লিখুন..."
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleNotify()}
          className="flex-1 px-5 py-4 text-sm text-white outline-none"
          style={{ background: "rgba(255,255,255,0.04)" }}
        />
        <button
          onClick={handleNotify}
          disabled={loading}
          className="px-6 py-4 text-sm font-bold tracking-wide transition"
          style={{
            background: loading ? "#5a0013" : "#8B001E",
            color: "#D4AF37",
            borderLeft: "1px solid rgba(212,175,55,0.3)",
            cursor: loading ? "not-allowed" : "pointer",
          }}>
          {loading ? "..." : "Notify Me"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-xs mb-3" style={{ color: "#ff6b6b" }}>{error}</p>
      )}

      {/* Progress */}
      <div className="w-full max-w-md mb-8 mt-4">
        <div className="flex justify-between text-xs mb-2 uppercase tracking-wider"
          style={{ color: "rgba(212,175,55,0.5)" }}>
          <span>✦ তৈরি হচ্ছে</span><span>45%</span>
        </div>
        <div className="h-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div className="h-full rounded-full w-[45%]"
            style={{ background: "linear-gradient(90deg,#8B001E,#D4AF37)" }} />
        </div>
      </div>

      {/* Features */}
      <div className="flex flex-wrap gap-2 justify-center">
        {["💎 হাতে তৈরি গহনা", "🏅 চাইনিজ জুয়েলারী", "🔒 নিরাপদ পেমেন্ট", "🚚 দ্রুত ডেলিভারি", "🔄 সহজ রিটার্ন"].map(f => (
          <span key={f} className="text-xs px-4 py-2 rounded-full tracking-wide"
            style={{ color: "rgba(212,175,55,0.7)", background: "rgba(139,0,30,0.2)", border: "1px solid rgba(139,0,30,0.5)" }}>
            {f}
          </span>
        ))}
      </div>

    </main>
  );
}