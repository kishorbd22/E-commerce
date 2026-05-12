export default function OrderTracker() {
  const steps = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
  return (
    <div className="rounded-xl border border-border bg-bg-card p-4 shadow-card">
      <div className="mb-3 h-2 rounded-full bg-gray-200">
        <div className="h-2 w-1/4 rounded-full bg-badge-green" />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step} className={`rounded p-2 text-sm ${index === 0 ? 'bg-green-100 text-badge-green' : 'bg-gray-100 text-gray-500'}`}>
            {step} {index === 0 ? '✓' : ''}
          </div>
        ))}
      </div>
    </div>
  );
}
