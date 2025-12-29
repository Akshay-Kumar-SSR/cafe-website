export default function LocationPage() {
    return (
      <main className="p-4">
        <h1 className="text-2xl font-bold mb-4">Location & Contact</h1>
  
        <iframe
          src="https://www.google.com/maps?q=chennai&output=embed"
          className="w-full h-64 rounded"
          loading="lazy"
        ></iframe>
  
        <p className="mt-4">
          📍 Chennai, Tamil Nadu  
          <br />
          📞 +91 98765 43210
        </p>
      </main>
    );
  }