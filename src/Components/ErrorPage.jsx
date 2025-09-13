import { useRouteError } from "react-router-dom"


const ErrorPage = () => {
    const error = useRouteError();
  return (
    <div className='container'>
      <h1>Opps! an error occured</h1>
      <p>{error.message}</p>

    </div>
  )
}

export default ErrorPage
