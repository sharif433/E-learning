function BlackPage() {
  return (
    <div className="fixed inset-0 w-full h-full" style={{ backgroundColor: '#000000' }}>
      <div className="absolute inset-0 bg-black"></div>
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="text-white text-2xl font-semibold opacity-10 hover:opacity-100 transition-opacity duration-500 cursor-default">
          Black Page
        </div>
      </div>
    </div>
  );
}

export default BlackPage;