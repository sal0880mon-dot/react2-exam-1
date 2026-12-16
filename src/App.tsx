// import JotaiAsyncTodo from "./pages/JotaiAsyncTodo"
// import JotaiSyncTodo from "./pages/JotaiSyncTodo"
// import ReduxSyncTodo from "./pages/ReduxSyncTodo"
// import ZustandAsyncTodo from "./pages/ZustandAsyncTodo"
// import ZustandSyncTodo from "./pages/ZustandSyncTodo"

import { createBrowserRouter } from "react-router"
import AsyncTodoWithRTKQwery from "./pages/AsyncTodoWithRTKQwery"
import Layout from "./pages/Layout"
import Home from "./pages/Home"
import { RouterProvider } from "react-router/dom"
import { Suspense } from "react"

const router=createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:'rtkq-todos',
        element:<AsyncTodoWithRTKQwery/>
      },
    ]
  }
])

const App = () => {
  return (
    <div>
      {/* <JotaiSyncTodo/>
      <ZustandSyncTodo/>
      <ReduxSyncTodo/>
      <br />
      <hr />
      <JotaiAsyncTodo/>
      <ZustandAsyncTodo/> */}
      <Suspense fallback={<h1>Loading...</h1>}> 
        <RouterProvider router={router}/>
      </Suspense>
    </div>
  )
}

export default App