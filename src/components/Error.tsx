import Lottie from 'lottie-react'
import errorAnimation from '../assets/lottie/No-Data.json'

const Error = () => {
  return (
    <>
    <Lottie  animationData={errorAnimation} loop={true}/>
    </>
  )
}

export default Error