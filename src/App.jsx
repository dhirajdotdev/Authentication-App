import { useEffect, useState } from "react";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [registerData, setRegisterData] = useState({
    email: "",
    password: "",
    username: "",
    role: "USER",
  });

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const API_BASE = "https://api.freeapi.app/api/v1/users";

  const clearMessages = () => {
    setMessage("");
    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    clearMessages();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(registerData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage("Account created successfully");
      setIsLogin(true);

      setRegisterData({
        email: "",
        password: "",
        username: "",
        role: "USER",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    clearMessages();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(loginData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage("Login successful");

      getCurrentUser();

      setLoginData({
        username: "",
        password: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async () => {
    try {
      const response = await fetch(`${API_BASE}/current-user`, {
        method: "GET",
        credentials: "include",
      });

      const result = await response.json();

      if (response.ok) {
        setUser(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = async () => {
    clearMessages();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setUser(null);
      setMessage("Logged out successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-black mb-2">Auth System</h1>

        <p className="text-zinc-400 mb-8">Authentication using FreeAPI</p>

        {message && (
          <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-2xl mb-5">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-2xl mb-5">
            {error}
          </div>
        )}

        {user ? (
          <div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 mb-6">
              <h2 className="text-2xl font-bold mb-5">Current User</h2>

              <div className="space-y-4">
                <div>
                  <p className="text-zinc-500 text-sm">Username</p>

                  <h3 className="text-lg font-semibold">{user.username}</h3>
                </div>

                <div>
                  <p className="text-zinc-500 text-sm">Email</p>

                  <h3 className="text-lg font-semibold">{user.email}</h3>
                </div>

                <div>
                  <p className="text-zinc-500 text-sm">Role</p>

                  <h3 className="text-lg font-semibold">{user.role}</h3>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              disabled={loading}
              className="w-full bg-red-500 hover:bg-red-600 transition py-4 rounded-2xl font-semibold disabled:opacity-50"
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
          </div>
        ) : (
          <>
            <div className="flex bg-zinc-950 rounded-2xl p-1 mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`w-1/2 py-3 rounded-2xl font-semibold transition ${
                  isLogin ? "bg-white text-black" : "text-zinc-400"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setIsLogin(false)}
                className={`w-1/2 py-3 rounded-2xl font-semibold transition ${
                  !isLogin ? "bg-white text-black" : "text-zinc-400"
                }`}
              >
                Register
              </button>
            </div>

            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="text-sm text-zinc-400 block mb-2">
                    Username
                  </label>

                  <input
                    type="text"
                    placeholder="Enter username"
                    value={loginData.username}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        username: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 block mb-2">
                    Password
                  </label>

                  <input
                    type="password"
                    placeholder="Enter password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-white transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black py-4 rounded-2xl font-semibold hover:bg-zinc-200 transition disabled:opacity-50"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label className="text-sm text-zinc-400 block mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="Enter email"
                    value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        email: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 block mb-2">
                    Username
                  </label>

                  <input
                    type="text"
                    placeholder="Choose username"
                    value={registerData.username}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        username: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 block mb-2">
                    Password
                  </label>

                  <input
                    type="password"
                    placeholder="Create password"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 block mb-2">
                    Role
                  </label>

                  <select
                    value={registerData.role}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        role: e.target.value,
                      })
                    }
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-white transition"
                  >
                    <option value="USER">USER</option>

                    <option value="ADMIN">ADMIN</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black py-4 rounded-2xl font-semibold hover:bg-zinc-200 transition disabled:opacity-50"
                >
                  {loading ? "Creating account..." : "Create Account"}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
