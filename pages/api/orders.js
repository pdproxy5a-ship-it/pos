// In a real app, this would connect to a database
let orders = [];
let orderIdCounter = 1;

export default function handler(req, res) {
  const { method, body } = req;

  switch (method) {
    case 'GET':
      // Return all orders
      return res.status(200).json(orders);

    case 'POST':
      try {
        const { items, total, paymentMethod, amountReceived, change } = body;

        // Validate required fields
        if (!items || !total || !paymentMethod) {
          return res.status(400).json({ error: 'Missing required fields' });
        }

        // Create new order
        const newOrder = {
          id: orderIdCounter++,
          items,
          total,
          paymentMethod,
          amountReceived: amountReceived || null,
          change: change || null,
          status: 'completed',
          timestamp: new Date().toISOString(),
          orderNumber: `ORD-${Date.now()}`
        };

        // Add to orders array (in real app, save to database)
        orders.unshift(newOrder); // Add to beginning for latest first

        // Limit orders to last 100 to prevent memory issues
        if (orders.length > 100) {
          orders = orders.slice(0, 100);
        }

        return res.status(201).json({
          success: true,
          order: newOrder,
          message: 'Order processed successfully'
        });

      } catch (error) {
        return res.status(500).json({ error: 'Internal server error' });
      }

    case 'DELETE':
      const { id } = body;
      if (!id) {
        return res.status(400).json({ error: 'Order ID required' });
      }

      orders = orders.filter(order => order.id !== id);
      return res.status(200).json({ success: true, message: 'Order deleted' });

    default:
      res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}