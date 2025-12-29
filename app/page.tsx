export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to Our Cafe ☕
      </h1>

      <p className="text-gray-600 mb-6">
        Fresh food, great taste, and quick service.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold">Quality Food</h2>
          <p className="text-sm text-gray-600">
            Freshly prepared every day
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold">Fast Service</h2>
          <p className="text-sm text-gray-600">
            Quick dine-in & takeaway
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold">Easy Ordering</h2>
          <p className="text-sm text-gray-600">
            Order directly from your phone
          </p>
        </div>
      </div>
    </main>
  );
}