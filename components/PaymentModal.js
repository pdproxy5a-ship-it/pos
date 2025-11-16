import { useState } from 'react';

export default function PaymentModal({ total, cart, onClose, onSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const calculateChange = () => {
    const received = parseFloat(amountReceived) || 0;
    return received - total;
  };

  const handleProcessPayment = async () => {
    if (!canProcessPayment) return;

    setIsProcessing(true);
    
    try {
      const paymentData = {
        method: paymentMethod,
        amountReceived: paymentMethod === 'cash' ? parseFloat(amountReceived) : null,
        change: paymentMethod === 'cash' ? calculateChange() : null
      };

      await onSuccess(paymentData);
    } catch (error) {
      console.error('Payment processing error:', error);
      alert('Payment processing failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const canProcessPayment = paymentMethod === 'cash' 
    ? (parseFloat(amountReceived) || 0) >= total
    : true;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Process Payment</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              disabled={isProcessing}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-3">Order Summary</h3>
          <div className="space-y-2">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mt-3 pt-3">
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-3">Payment Method</h3>
          <div className="grid grid-cols-2 gap-2">
            {['cash', 'card', 'mobile'].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                disabled={isProcessing}
                className={`p-3 border rounded-lg text-center transition-colors duration-200 ${
                  paymentMethod === method
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span className="font-medium capitalize">{method}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Amount Received (Cash only) */}
        {paymentMethod === 'cash' && (
          <div className="p-6 border-b border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount Received
            </label>
            <input
              type="number"
              step="0.01"
              value={amountReceived}
              onChange={(e) => setAmountReceived(e.target.value)}
              disabled={isProcessing}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
              placeholder="0.00"
            />
            {amountReceived && (
              <div className="mt-2 text-sm">
                <span className="text-gray-600">Change: </span>
                <span className={`font-bold ${
                  calculateChange() >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ${calculateChange().toFixed(2)}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="p-6">
          <button
            onClick={handleProcessPayment}
            disabled={!canProcessPayment || isProcessing}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors duration-200 ${
              canProcessPayment && !isProcessing
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              `Complete ${paymentMethod.toUpperCase()} Payment`
            )}
          </button>
        </div>
      </div>
    </div>
  );
}