import NavbarBlog from '../NavbarBlog'
import Container from '../Container'

type Iprops = {
  children: React.ReactNode
}

function BlogPageBase(props: Iprops) {
  return (
    <>
      <NavbarBlog />
      <Container>{props.children}</Container>
    </>
  )
}

export default BlogPageBase
