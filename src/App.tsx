
import './App.css'
import MyComponents from "./components/MyComponents.tsx";

function App() {
  return (
      <>
          <MyComponents text={'hello 1'}>
              lorem ipsum dolor sit amet
              </MyComponents>
            <MyComponents text={'title 2'}>

            </MyComponents>
          <MyComponents text={'title 3'} />
        {/*{MyComponents({text:'Hello 2'})}*/}
      </>
  )
}

export default App
