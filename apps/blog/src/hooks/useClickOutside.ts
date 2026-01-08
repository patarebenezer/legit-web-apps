import { useEffect, RefObject } from 'react'

/**
 * A custom React hook that listens for clicks outside of a specified element.
 *
 * @template T
 * @param {React.RefObject<T>} ref - A reference to the element to be watched for clicks outside.
 * @param {function(_event: MouseEvent): void} callback - A function to be called when a click outside of the specified element occurs.
 * @returns {void}
 *
 * @description
 * This hook can be used to detect clicks outside of a specific element, such as a dropdown menu or modal, and perform some action as a result. When the `ref` element is clicked, the `callback` function is called.
 *
 */

const useClickOutside = <T extends HTMLElement>(ref: RefObject<T>, callback: (_event: MouseEvent) => void) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback(event)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [ref, callback])
}

export default useClickOutside
