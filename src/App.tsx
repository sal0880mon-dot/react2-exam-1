import JotaiAsyncTodo from "./pages/JotaiAsyncTodo"
import JotaiSyncTodo from "./pages/JotaiSyncTodo"
import ReduxSyncTodo from "./pages/ReduxSyncTodo"
import ZustandAsyncTodo from "./pages/ZustandAsyncTodo"
import ZustandSyncTodo from "./pages/ZustandSyncTodo"

const App = () => {
  return (
    <div>
      <JotaiSyncTodo/>
      <ZustandSyncTodo/>
      <ReduxSyncTodo/>
      <br />
      <hr />
      <JotaiAsyncTodo/>
      <ZustandAsyncTodo/>
    </div>
  )
}

export default App