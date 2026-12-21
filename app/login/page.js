import LoginForm from './LoginForm';

export const metadata = { title: 'Log in | CRS Portal' };

export default function LoginPage() {
  return (
    <>
      <h1>Log in</h1>
      <div className="card"><LoginForm /></div>
    </>
  );
}
