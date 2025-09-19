export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-box">
          <h1 className="brand">Gradiator</h1>
          <h2>{title}</h2>
          <p>{subtitle}</p>
          {children}
        </div>
      </div>
      <div className="auth-right">
           <div className="background"></div>
        <div className="bg-overlay"></div>
      </div>
    </div>
  );
}
