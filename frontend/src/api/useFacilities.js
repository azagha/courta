import { useCallback } from 'react'
import { getFacilities, getFacility } from './facilities'
import useRequest from './useRequest'

export default function useFacilities(id, { sportId } = {}) {
  const load = useCallback((signal) => id === undefined
    ? getFacilities(signal, sportId)
    : getFacility(id, signal), [id, sportId])
  return useRequest(load)
}
