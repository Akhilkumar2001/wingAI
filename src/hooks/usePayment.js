import { useSelector, useDispatch } from 'react-redux'
import { useCallback } from 'react'
import {
  initiatePayment,
  fetchSubscription,
  cancelSubscription,
  clearPaymentError,
  clearPaymentSuccess,
} from '../store/slices/paymentSlice'

export function usePayment() {
  const dispatch = useDispatch()
  const payment = useSelector((state) => state.payment)

  const startPayment = useCallback(
    ({ plan, billingCycle }) => dispatch(initiatePayment({ plan, billingCycle })),
    [dispatch]
  )

  const loadSubscription = useCallback(
    () => dispatch(fetchSubscription()),
    [dispatch]
  )

  const cancel = useCallback(
    () => dispatch(cancelSubscription()),
    [dispatch]
  )

  const resetError = useCallback(() => dispatch(clearPaymentError()), [dispatch])
  const resetSuccess = useCallback(() => dispatch(clearPaymentSuccess()), [dispatch])

  return {
    ...payment,
    startPayment,
    loadSubscription,
    cancel,
    resetError,
    resetSuccess,
  }
}
