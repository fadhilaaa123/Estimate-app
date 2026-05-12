'use client'

export default function AuthErrorPage() {
  return (
    <main className="min-h-screen bg-brand-blue text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
          <div className="text-8xl font-bold mb-4">✕</div>
          <h1 className="text-display text-5xl md:text-6xl mb-4">Terjadi Kesalahan</h1>
        </div>

        <div className="space-y-4 text-lg opacity-90">
          <p>Sesuatu yang tidak terduga terjadi saat proses autentikasi.</p>
          <p className="text-sm opacity-70 mt-6">
            Silakan coba lagi atau hubungi support jika masalah terus berlanjut.
          </p>
        </div>
      </div>
    </main>
  )
}
