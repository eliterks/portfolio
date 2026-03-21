export const metadata = {
  title: "Blog | Ravi Kumar Srivastava",
  description: "Insights, tutorials, and development notes from Ravi Kumar Srivastava.",
};

export default function BlogPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">Blog</h1>
      <p className="text-neutral-400 mb-8">
        Articles and notes will appear here. Stay tuned!
      </p>
      <div className="rounded-xl border border-white/10 p-6 bg-gradient-to-br from-[#0f1329] to-[#1a1f3b]">
        <h2 className="text-2xl font-semibold mb-2">Coming Soon</h2>
        <p className="text-sm text-neutral-400">
          I am curating content on modern web development, performance, 3D graphics, and product engineering. Check back shortly or connect via social links.
        </p>
      </div>
    </main>
  );
}
