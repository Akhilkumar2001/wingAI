import api from './api'

// ─── Payment API Calls ───────────────────────────────────────────────────────

export const paymentService = {
  createOrder:        (payload) => api.post('/payments/create-order', payload),
  verifyPayment:      (payload) => api.post('/payments/verify', payload),
  getSubscription:    ()        => api.get('/payments/subscription'),
  cancelSubscription: ()        => api.post('/payments/cancel'),
}

// ─── Razorpay Checkout.js Dynamic Loader ─────────────────────────────────────

let razorpayScriptPromise = null

export function loadRazorpayScript() {
  if (razorpayScriptPromise) return razorpayScriptPromise

  razorpayScriptPromise = new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => {
      razorpayScriptPromise = null
      reject(new Error('Failed to load Razorpay checkout script.'))
    }
    document.body.appendChild(script)
  })

  return razorpayScriptPromise
}

// ─── Open Razorpay Checkout Popup ────────────────────────────────────────────

export function openRazorpayCheckout({ orderId, amount, currency, keyId, user, plan, billingCycle }) {
  return new Promise((resolve, reject) => {
    const options = {
      key: keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount,
      currency,
      name: 'WingAI',
      description: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan — ${billingCycle}`,
      image: '/favicon.svg',
      order_id: orderId,
      prefill: {
        name: user.name,
        email: user.email,
      },
      theme: {
        color: '#7c3aed',
      },
      modal: {
        ondismiss() {
          reject(new Error('PAYMENT_DISMISSED'))
        },
      },
      handler(response) {
        resolve({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          plan,
          billingCycle,
        })
      },
    }

    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (response) => {
      reject(new Error(response.error?.description || 'Payment failed.'))
    })
    rzp.open()
  })
}
