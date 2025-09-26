import Header from "./Header"
import { useState } from "react"

const Login = () => {
    const [isSignIn, setIsSignIn] = useState(true)
    const toogleSignIn = () => {
        setIsSignIn(!isSignIn)
    }
    return (
        <div>
            <Header />
            <div className="absolute">
                <img
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/fcfcd5ee-d40a-43d7-bebc-9e9aae7f7798/web/IN-en-20250922-TRIFECTA-perspective_4fd75b17-c493-446a-a3de-3d1ab753c304_medium.jpg"
                    alt="background"
                />
            </div>
            <form className="p-12 bg-black/70 absolute w-3/12 my-36 mx-auto right-0 left-0 text-white">
                <h1 className="font-bold text-3xl py-4">{isSignIn ? "SigIn" : "SignUp"}</h1>
                {
                    !isSignIn &&
                    <input type="text" placeholder="Name" className="py-2 m-2 w-full border border-gray-700 rounded-sm bg-gray-700" />
                }

                <input type="text" placeholder="Email Address" className="py-2 m-2 w-full border border-gray-700 rounded-sm bg-gray-700" />
                <input type="password" placeholder="password" className="py-2 m-2 w-full  border border-gray-700 rounded-sm bg-gray-700" />
                <button className="py-2 mx-2 my-2 w-full bg-red-500 rounded-sm">{isSignIn ? "SignIn" : "SignUp"}</button>
                <p className="py-4 cursor-pointer">
                    {isSignIn ? "New to Netflix?" : "Already Registered."}
                    <b onClick={toogleSignIn}>{isSignIn ? "Sign up now." : "SignIn"}</b>
                </p>

            </form>

        </div>
    )

}
export default Login