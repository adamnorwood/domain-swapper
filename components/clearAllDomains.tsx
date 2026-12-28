/**
 * This component provides a means of clearing all domains from the store.
 */
import { PaintRoller } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"

import { clearDomains, selectDomains } from "./domainSwapperSlice"

export function ClearAllDomains() {
  const domains = useSelector(selectDomains)
  const dispatch = useDispatch()
  const isDisabled = domains.length === 0

  return (
    <button
      className="button--clear"
      disabled={isDisabled}
      onClick={() =>
        !isDisabled &&
        window.confirm(
          "Are you sure you want to remove all of your domain and start over?"
        ) &&
        dispatch(clearDomains())
      }>
      <PaintRoller /> Start fresh
    </button>
  )
}
