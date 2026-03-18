

import  Content  from './components/Content'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
 let user =" kesavan"

  return (
    <>
      <Header user = {user}/>
      <Content />

      <Footer />
    </>
  )
}

export default App
