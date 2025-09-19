import { useNavigate } from "react-router"
import { appRoutes } from "../../../routes"

export function AppLogo() {
    const navigate = useNavigate()
    
    return (
        <a className="header-logo" onClick={() => navigate(appRoutes.home)}>
            <img src="/images/social.png" alt="logo" width="40" height="40" />
        </a>
    )
}