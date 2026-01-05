import React, { useState } from "react";
import "./login.css";
import Logo from "../../components/logo/logo.js";
import Input from "../../components/input/input.js";
import Button from "../../components/button/button.js";

export default function Login() {
  const [activeTab, setActiveTab] = useState("login");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupError, setSignupError] = useState("");

  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError("");

    setTimeout(() => {
      setIsLoading(false);

      console.log("Login:", { email: loginEmail, password: loginPassword });
    }, 1000);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSignupError("");

    setTimeout(() => {
      setIsLoading(false);

      console.log("Signup:", {
        username: signupUsername,
        email: signupEmail,
        password: signupPassword,
      });
    }, 1000);
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setForgotPasswordError("");

    setTimeout(() => {
      setIsLoading(false);
      console.log("Forgot password:", { email: forgotPasswordEmail });
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <Logo />

        {!showForgotPassword && (
          <div className="login-tabs">
            <button
              className={`login-tab ${activeTab === "login" ? "active" : ""}`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              className={`login-tab ${
                activeTab === "cadastro" ? "active" : ""
              }`}
              onClick={() => setActiveTab("cadastro")}
            >
              Cadastro
            </button>
          </div>
        )}

        {activeTab === "login" && !showForgotPassword && (
          <div className="login-form-container">
            <div className="login-form-header">
              <h2 className="login-form-title">Bem-vindo de volta</h2>
              <p className="login-form-subtitle">
                Entre com suas credenciais para continuar
              </p>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              {loginError && <div className="login-error">{loginError}</div>}

              <Input
                id="login-email"
                label="E-mail"
                type="email"
                placeholder="seu@email.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />

              <Input
                id="login-password"
                label="Senha"
                type="password"
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                showPasswordToggle={true}
              />

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Entrando..." : "Entrar"}
              </Button>

              <button
                type="button"
                className="login-forgot-password"
                onClick={() => setShowForgotPassword(true)}
              >
                Esqueceu sua senha?
              </button>
            </form>
          </div>
        )}

        {activeTab === "cadastro" && !showForgotPassword && (
          <div className="login-form-container">
            <div className="login-form-header">
              <h2 className="login-form-title">Criar conta</h2>
              <p className="login-form-subtitle">
                Comece sua jornada de cultivo de hábitos
              </p>
            </div>

            <form onSubmit={handleSignup} className="login-form">
              {signupError && <div className="login-error">{signupError}</div>}

              <Input
                id="signup-username"
                label="Nome de usuário"
                type="text"
                placeholder="joaosilva"
                value={signupUsername}
                onChange={(e) => setSignupUsername(e.target.value)}
                required
              />

              <Input
                id="signup-email"
                label="E-mail"
                type="email"
                placeholder="seu@email.com"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />

              <Input
                id="signup-password"
                label="Senha"
                type="password"
                placeholder="••••••••"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
                showPasswordToggle={true}
              />

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Criando conta..." : "Criar conta"}
              </Button>
            </form>
          </div>
        )}

        {showForgotPassword && (
          <div className="login-form-container">
            <div className="login-form-header">
              <h2 className="login-form-title">Esqueceu sua senha?</h2>
              <p className="login-form-subtitle">
                Insira seu e-mail e enviaremos um link de recuperação
              </p>
            </div>

            <form onSubmit={handleForgotPassword} className="login-form">
              {forgotPasswordError && (
                <div className="login-error">{forgotPasswordError}</div>
              )}

              <div className="input-container">
                <label htmlFor="forgot-email" className="input-label">
                  E-mail
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  required
                  className="input-field"
                />
                <p className="input-helper-text">
                  Digite o e-mail cadastrado em sua conta
                </p>
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Enviando..." : "Enviar link de recuperação"}
              </Button>

              <button
                type="button"
                className="login-back-button"
                onClick={() => setShowForgotPassword(false)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m12 19-7-7 7-7"></path>
                  <path d="M19 12H5"></path>
                </svg>
                Voltar ao login
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
