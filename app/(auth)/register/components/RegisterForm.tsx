'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuthStore } from "@/app/store/auth";

export default function RegisterForm() {
  const router = useRouter();
  const { registerUser } = useAuthStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill all fields');
      return;
    }

    try {
      await registerUser(formData);
      toast.success('Successfully registered!');
      router.push('/');
    } catch {
      toast.error('Error while registration');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-[#f3f9f4] shadow-lg rounded-2xl border border-[#a3bfae]">
      <h2 className="text-3xl font-bold text-[#254d32] mb-6 text-center tracking-wide">Register</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#254d32]">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-2 border border-[#a3bfae] rounded-md bg-[#ffffff] text-[#1f2b20] focus:outline-none focus:ring-2 focus:ring-[#6c9a7a]"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#254d32]">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-2 border border-[#a3bfae] rounded-md bg-[#ffffff] text-[#1f2b20] focus:outline-none focus:ring-2 focus:ring-[#6c9a7a]"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-[#254d32]">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-2 border border-[#a3bfae] rounded-md bg-[#ffffff] text-[#1f2b20] focus:outline-none focus:ring-2 focus:ring-[#6c9a7a]"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="mt-4 bg-[#254d32] text-white py-2 px-4 rounded-md hover:bg-[#1f402a] transition-colors"
        >
          Register
        </button>
      </form>
    </div>
  );
}
