import "./App.css"
import Tabs from "./components/Tabs/Tabs"
import { content } from "./data/content"
import CommonLayout from "./layout/CommonLayout/CommonLayout"

function App() {
  console.log(content, "content")
  return (
    <>
      <CommonLayout>
        <Tabs />
      </CommonLayout>
    </>
  )
}

export default App
