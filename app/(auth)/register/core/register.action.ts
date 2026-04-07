"use server";

import axios from "axios";
import { redirect } from "next/navigation";

import { register } from "@/lib/sdk/auth/methods";

function getErrorMessage(error: unknown, fallback: string) {
	if (axios.isAxiosError(error)) {
		const message = (error.response?.data as { message?: string } | undefined)?.message;
		return message ?? fallback;
	}

	if (error instanceof Error) {
		return error.message;
	}

	return fallback;
}

export async function registerAction(formData: FormData) {
	const name = String(formData.get("name") ?? "").trim();
	const email = String(formData.get("email") ?? "").trim();
	const password = String(formData.get("password") ?? "").trim();
	const confirmPassword = String(formData.get("confirmPassword") ?? "").trim();

	if (!name || !email || !password || !confirmPassword) {
		redirect("/register?error=Semua%20field%20wajib%20diisi");
	}

	if (password !== confirmPassword) {
		redirect("/register?error=Konfirmasi%20password%20tidak%20sesuai");
	}

	try {
		await register({ name, email, password });
	} catch (error) {
		const message = getErrorMessage(error, "Registrasi gagal");
		redirect(`/register?error=${encodeURIComponent(message)}`);
	}

	redirect("/login?success=Registrasi%20berhasil%2C%20silakan%20login");
}
