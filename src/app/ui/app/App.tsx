import './App.module.css'
import s from './App.module.css'
import {Routing} from "@/common/routing";
import {Header} from "@/common/components";

function App() {

    // useEffect(() => {
    //    fetch('https://musicfun.it-incubator.app/api/1.0/auth/login', {
    //        method: 'POST',
    //        headers: {
    //            'API-KEY': '360d545e-731d-4b22-9f11-a6f375d41da0'
    //        },
    //        body: {
    //            code: 'jY7E9Q3TFiWyLFn',
    //            redirectUri: "http://localhost:3000/oauth2/callback",
    //            accessTokenTTL: "3m",
    //            rememberMe: true
    //        }
    //    })
    // }, []);

    return (
        <>
            <Header/>
            <div className={s.layout}>
                <Routing/>
            </div>
        </>
    )
}

export default App
