import { getBoolean, setBoolean } from './local-storage'

/** The localStorage key for the show first parent only setting */
export const showFirstParentOnlyKey = 'showFirstParentOnly'

/** The default value for show first parent only */
export const showFirstParentOnlyDefault = false

/**
 * Get the current value of the show first parent only setting from localStorage
 */
export const getShowFirstParentOnly = (): boolean =>
  getBoolean(showFirstParentOnlyKey, showFirstParentOnlyDefault)

/**
 * Set the show first parent only setting in localStorage
 */
export const setShowFirstParentOnly = (value: boolean) =>
  setBoolean(showFirstParentOnlyKey, value)
