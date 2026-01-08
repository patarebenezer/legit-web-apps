import Container from '../Container'

type Iprops = {
  children: React.ReactNode
}
function BlogPageBase(props: Iprops) {
  return <Container className='min-h-screen'>{props.children}</Container>
}

export default BlogPageBase
