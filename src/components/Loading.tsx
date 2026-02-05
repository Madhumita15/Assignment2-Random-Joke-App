import Lottie from 'lottie-react'
import loadingAnimation from "../assets/lottie/Loading animation.json"

const Loading = () => {


  return (
    <>
    <Lottie animationData={loadingAnimation} loop={true} />

    </>
  )
}

export default Loading