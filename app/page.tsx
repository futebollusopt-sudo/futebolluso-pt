export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">⚽ Futebol Luso</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-lg p-8 text-white mb-8">
          <h2 className="text-4xl font-bold mb-4">Bem-vindo ao Futebol Luso</h2>
          <p className="text-xl opacity-90">O seu portal completo de futebol português</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Últimas Notícias</h3>
            <p className="text-gray-600">Conteúdo em breve...</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Próximos Jogos</h3>
            <p className="text-gray-600">Conteúdo em breve...</p>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>© 2025 Futebol Luso. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
