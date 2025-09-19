import { useNavigate } from 'react-router';
import { appRoutes } from '../../../routes';
import { AppLogo } from '../../components/app-logo';
import { SearchInput } from '../../../features/search/components/search-input';
import { useGetMeQuery } from '../../../features/auth/services/queries';
import { logoutHelper } from '../../../features/auth/utilities/auth';
import './style.css';

export function Navbar() {
  const navigate = useNavigate();
  const { data: user } = useGetMeQuery()

  return (
    <header id="top-nav">
        <nav>
            {/* logo */}
            <AppLogo />

            {/* search bar */}
            <SearchInput />

            {/* auth */}
            {user ? (
              <div className='auth-actions'>
                <p style={{ fontSize: '1.5rem' }}>{user.name}</p>
                <button className="register-button" onClick={() => logoutHelper()}>Log out</button>
              </div>
            ) : (
              <div className='auth-actions'>
                <button className="login-button" onClick={() => navigate(appRoutes.auth.login)}>Login</button>
                <button className="register-button" onClick={() => navigate(appRoutes.auth.signUp)}>Sign up</button>
              </div>
            )}
        </nav>
    </header>
  );
}