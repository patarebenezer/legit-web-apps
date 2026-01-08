import { FC } from 'react'
import { ErrorBoundary } from 'react-error-boundary'

interface IProps {
  children?: any
}

function ErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div role='alert'>
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  )
}

const App: FC<IProps> = props => {
  const { children } = props
  return <ErrorBoundary FallbackComponent={ErrorFallback}>{children}</ErrorBoundary>
}

export default App
