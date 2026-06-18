import { connectDB } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
	const db = await connectDB();

	const users = db.collection("users");

	await users.insertOne({
		name: "Teste",
		USER_PRO: 1,
	});

	return Response.json({ ok: true });
}
