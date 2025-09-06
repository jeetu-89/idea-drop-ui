import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/(auth)/login/")({
  component: LoginPage,
});

function LoginPage() {
  //states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Login</h1>
      <form className="space-y-2.5">
        
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 rounded focus:outline-0 focus:ring ring-gray-500"
          type="text"
        />
        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 rounded focus:outline-0 focus:ring ring-gray-500"
          type="text"
        />
        <button className="bg-blue-600 text-white font-medium px-4 py-2 rounded-md w-full hover:bg-blue-700 transition cursor-pointer mt-1" type="submit">Login</button>
      </form>
    </div>
  );
}
