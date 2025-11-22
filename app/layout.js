import "./globals.css";

export const metadata = {
  title: "TinyLink",
  description: "Simple URL shortener",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="w-full border-b bg-white">
          <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
            <div className="text-xl font-semibold text-slate-900">TinyLink</div>
            <nav className="text-sm text-slate-600">
              <a href="/" className="hover:underline">Dashboard</a>
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto p-6">
          {children}
        </main>

        <footer className="w-full border-t bg-white mt-8">
          <div className="max-w-4xl mx-auto p-4 text-sm text-slate-500">
            © TinyLink
          </div>
        </footer>
      </body>
    </html>
  );
}
