"use client";

import { signIn } from "@/app/auth/auth-client";

export default function GithubButton() {
	return (
		<button
			className="bg-slate-200 p-2 rounded text-lg cursor-pointer"
			onClick={() => signIn.social({ provider: "github" })}
		>
			Signin with Github
		</button>
	);
}
