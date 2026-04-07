"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { login } from "@/lib/sdk/auth/methods";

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

export async function loginAction(formData: FormData) {
	const email = String(formData.get("email") ?? "").trim();
	const password = String(formData.get("password") ?? "").trim();

	if (!email || !password) {
		redirect("/login?error=Email%20dan%20password%20wajib%20diisi");
	}

	let token = "";

	try {
		const response = await login({ email, password });

		if (!response.token) {
			redirect("/login?error=Token%20tidak%20ditemukan");
		}

		token = response.token;
	} catch (error) {
		const message = getErrorMessage(error, "Login gagal");
		redirect(`/login?error=${encodeURIComponent(message)}`);
	}

	const cookieStore = await cookies();
	cookieStore.set("token", token, {
		httpOnly: true,
		sameSite: "lax",
		secure: process.env.NODE_ENV === "production",
		path: "/",
		maxAge: 60 * 60 * 24,
	});

	redirect("/dashboard");
}
