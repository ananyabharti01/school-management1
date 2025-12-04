"use client";

import { useForm } from "react-hook-form";

type FormValues = {
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  emailid: string;
  image: FileList;
};

export default function AddSchoolPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === "image") {
        if (data.image?.[0]) formData.append("image", data.image[0]);
      } else {
        formData.append(key, value as string);
      }
    });

    const res = await fetch("/api/add-school", {
      method: "POST",
      body: formData,
    });

    alert(res.ok ? "School added" : "Error adding school");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg space-y-3"
      >
        <h1 className="text-2xl font-bold text-center mb-4">Add School</h1>

        <input
          {...register("name", { required: "Name is required" })}
          placeholder="School name"
          className="w-full border rounded p-2"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

        <input
          {...register("address", { required: "Address is required" })}
          placeholder="Address"
          className="w-full border rounded p-2"
        />

        <input
          {...register("city", { required: "City is required" })}
          placeholder="City"
          className="w-full border rounded p-2"
        />

        <input
          {...register("state")}
          placeholder="State"
          className="w-full border rounded p-2"
        />

        <input
          {...register("contact")}
          placeholder="Contact number"
          className="w-full border rounded p-2"
        />

        <input
          {...register("emailid")}
          type="email"
          placeholder="Email"
          className="w-full border rounded p-2"
        />

        <input
          {...register("image")}
          type="file"
          accept="image/*"
          className="w-full border rounded p-2"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold"
        >
          Save
        </button>
      </form>
    </div>
  );
}
