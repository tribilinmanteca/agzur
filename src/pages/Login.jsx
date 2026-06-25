function Login() {
  return (
    <div>
      <h2>Login</h2>
      <form>
        <div>
          <label htmlFor="usuario">user:</label>
          <input type="text" id="usuario" />
        </div>
        <div>
          <label htmlFor="contraseña">Password:</label>
          <input type="password" id="contraseña" />
        </div>
        <button type="submit">ingresar</button>
      </form>
    </div>
  );
};

export default Login;