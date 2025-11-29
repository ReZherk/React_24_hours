import { GlobalStyles, MyRoutes, Siderbar } from "./index"
import styled from "styled-components"
import { Device } from "./styles/breakpoints"

function App() {
  return (
    <Container>
      <GlobalStyles />
      <section className="contentSiderbar">
        <Siderbar />
      </section>
      <section className="contentMenuambur">menuamurgyuesas</section>
      <section className="contentRouters">
        <MyRoutes />
      </section>
    </Container>
  )
}

const Container = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  background-color: black;

  .contentSiderbar {
    display: none;
    background-color: rgba(78, 45, 78, 0.5);
  }
  
  .contentMenuambur {
    position: absolute;
    background-color: rgba(255, 23, 255, 0.5);
  }

  .contentRouters {
    background-color: rgba(126, 187, 27, 0.5);
    grid-column: 1;
    width: 100%;
  }

  @media ${Device.tablet} {
    grid-template-columns: 88px 1fr;

    .contentSiderbar {
      display: initial;
    }
    
    .contentMenuambur {
      display: none;
    }

    .contentRouters {
      grid-column: 2;
    }
  }
`

export default App
