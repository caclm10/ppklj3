import { UNAUTHORIZED } from "@/lib/messages";
import { cookies } from "next/headers";
import PocketBase, { type AuthRecord } from "pocketbase";

const url = process.env.NEXT_PUBLIC_POCKETBASE_URL;
if (!url) {
    throw new Error("PocketBase URL not defined.");
}

async function createBasePB() {
    const pb = new PocketBase(url);

    const cookieStore = await cookies();

    pb.authStore.loadFromCookie(cookieStore.toString());

    return pb;
}

async function createPB() {
    const pb = await createBasePB();

    try {
        if (pb.authStore.isValid) {
            await pb.collection("users").authRefresh();
        }
    } catch {
        pb.authStore.clear();
    }

    return pb;
}

async function createProtectedPB() {
    const pb = await createBasePB();

    if (!pb.authStore.isValid) {
        throw new Error(UNAUTHORIZED);
    }

    return pb;
}

async function setPBAuth(token: string, record: AuthRecord) {
    const cookieStore = await cookies();

    cookieStore.set(
        "pb_auth",
        JSON.stringify({
            token,
            record,
        }),
        {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        }
    );
}

export { createBasePB, createPB, createProtectedPB, setPBAuth };
