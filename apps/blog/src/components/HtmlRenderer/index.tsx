import { useEffect, useState, HTMLAttributes } from 'react'
import DOMPurify from 'dompurify'

interface HTMLRendererProps extends HTMLAttributes<HTMLDivElement> {
  html: string
}

const HTMLRenderer = ({ html, ...rest }: HTMLRendererProps): JSX.Element => {
  const [renderedHTML, setRenderedHTML] = useState<string>('')
  useEffect(() => {
    const sanitizeHTML = async () => {
      if (typeof window !== 'undefined') {
        setRenderedHTML(DOMPurify.sanitize(html, { ALLOWED_ATTR: ['class'] }))
      } else {
        setRenderedHTML(html)
      }
    }
    sanitizeHTML()
  }, [html])
  return <div dangerouslySetInnerHTML={{ __html: renderedHTML }} {...rest} />
}

export default HTMLRenderer
