import { useLayoutEffect } from 'react'

export default function useResizeableContent() {
  useLayoutEffect(() => {
    const handler: any = document.querySelector('#handler')
    const wrapper = handler?.closest('#wrapper')
    const boxLeft = wrapper?.querySelector('#box')
    let isHandlerDragging = false

    document.addEventListener('mousedown', function (e) {
      if (e.target === handler) isHandlerDragging = true
    })

    document.addEventListener('mousemove', function (e) {
      if (!isHandlerDragging) return false
      const containerOffsetLeft = wrapper?.offsetLeft
      const pointerRelativeXpos = e.clientX - containerOffsetLeft
      const boxLeftminWidth = 420
      boxLeft.style.width = Math.max(boxLeftminWidth, pointerRelativeXpos - 8) + 'px'
      boxLeft.style.flexGrow = 0
    })

    document.addEventListener('mouseup', function (e) {
      isHandlerDragging = false
    })

    return () => {}
  })
}
