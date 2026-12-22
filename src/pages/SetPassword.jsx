
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function SetPassword({ onComplete }) {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Wachtwoord moet minimaal 8 tekens bevatten.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Wachtwoorden komen niet overeen.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }
    sessionStorage.removeItem("velo_password_setup");
    onComplete();
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
         <div className="mb-6 flex justify-center">
          <img
            src={`${import.meta.env.BASE_URL}/logo.jpg`}
            alt="VELO.BE"
            className="h-10 w-auto object-contain"
          />
        </div>
        <h1 className="mb-2 text-center text-3xl font-bold">
          Maak een wachtwoord aan
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Stel een wachtwoord in om toegang te krijgen tot VELO E-Learning.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="password"
            placeholder="Nieuw wachtwoord"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="password"
            placeholder="Wachtwoord bevestigen"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full rounded-lg border p-3"
          />

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Aan het opslaan..." : "Opslaan"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SetPassword;
