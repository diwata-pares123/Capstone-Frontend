import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import {
  getCatalog,
  registerProduct as registerProductApi,
  restockItem as restockItemApi,
  getLowStockAlerts,
} from '../services/inventoryService.js'

export function useInventory() {
  const { accessToken } = useAuth()
  const [items, setItems] = useState([])
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCatalog = useCallback(async () => {
    if (!accessToken) return
    setLoading(true)
    setError(null)
    try {
      const res = await getCatalog({ token: accessToken })
      setItems(res.data || [])
    } catch (err) {
      setError(err.message || 'Failed to fetch inventory')
    } finally {
      setLoading(false)
    }
  }, [accessToken])

  const fetchAlerts = useCallback(async () => {
    if (!accessToken) return
    try {
      const res = await getLowStockAlerts({ token: accessToken })
      setAlerts(res.data || [])
    } catch {
      setAlerts([])
    }
  }, [accessToken])

  const registerProduct = useCallback(
    async (product) => {
      if (!accessToken) throw new Error('Not authenticated')
      await registerProductApi({ token: accessToken, ...product })
      await fetchCatalog()
    },
    [accessToken, fetchCatalog]
  )

  const restockItem = useCallback(
    async (item_id, quantity_added) => {
      if (!accessToken) throw new Error('Not authenticated')
      await restockItemApi({ token: accessToken, item_id, quantity_added })
      await fetchCatalog()
    },
    [accessToken, fetchCatalog]
  )

  useEffect(() => {
    fetchCatalog()
    fetchAlerts()
  }, [fetchCatalog, fetchAlerts])

  return {
    items,
    alerts,
    loading,
    error,
    refresh: fetchCatalog,
    registerProduct,
    restockItem,
  }
}
