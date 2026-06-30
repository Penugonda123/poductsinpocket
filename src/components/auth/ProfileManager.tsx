"use client";

import Image from "next/image";
import { Camera, Home, KeyRound, MapPin, Save } from "lucide-react";
import { FormEvent, useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";

export function ProfileManager() {
  const dispatch = useAppDispatch();
  const [avatar, setAvatar] = useState("https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(addToast({ title: "Profile saved", description: "Profile API hook is ready.", type: "success" }));
  }

  return (
    <section className="container-page grid gap-8 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <aside className="surface rounded-md border p-6 shadow-line">
        <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full">
          <Image src={avatar} alt="User profile picture" fill sizes="144px" className="object-cover" />
        </div>
        <label className="btn-secondary mt-5 w-full cursor-pointer">
          <Camera className="h-4 w-4" />
          Upload Profile Picture
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={() => setAvatar("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80")}
          />
        </label>
        <div className="mt-6 grid gap-3 text-sm text-muted">
          <p className="flex gap-2"><Home className="h-4 w-4 text-leaf-700 dark:text-leaf-300" /> 2 saved addresses</p>
          <p className="flex gap-2"><KeyRound className="h-4 w-4 text-leaf-700 dark:text-leaf-300" /> Password last changed 12 days ago</p>
        </div>
      </aside>
      <form onSubmit={submit} className="surface rounded-md border p-6 shadow-soft">
        <h2 className="text-2xl font-black">Edit Profile</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Full name", "Pocket Customer"],
            ["Email", "customer@example.com"],
            ["Phone", "+91 98765 43210"],
            ["Pincode", "520001"]
          ].map(([label, value]) => (
            <label key={label} className="text-sm font-semibold">
              {label}
              <input defaultValue={value} className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
            </label>
          ))}
          <label className="text-sm font-semibold">
            Current Password
            <input type="password" className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
          </label>
          <label className="text-sm font-semibold">
            New Password
            <input type="password" className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
          </label>
          <label className="text-sm font-semibold sm:col-span-2">
            Manage Address
            <span className="relative mt-2 block">
              <MapPin className="absolute left-3 top-4 h-4 w-4 text-muted" />
              <textarea defaultValue="Market Road, Vijayawada, Andhra Pradesh" rows={4} className="focus-ring w-full rounded-md border bg-transparent py-3 pl-10 pr-4 text-sm" style={{ borderColor: "var(--border)" }} />
            </span>
          </label>
        </div>
        <button type="submit" className="btn-primary mt-6">
          <Save className="h-4 w-4" />
          Save Profile
        </button>
      </form>
    </section>
  );
}
