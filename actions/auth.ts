"use server";

import type { ActionResponse } from "@/types/action";
import { handleActionError } from "@/lib/server/action";
import { createPB, setPBAuth } from "@/lib/server/pocketbase";
import { validate } from "@/lib/validation";
import { loginSchema } from "@/schemas/auth";

async function login(payload: unknown): Promise<ActionResponse> {
    try {
        const { data } = validate(loginSchema, payload);

        const pb = await createPB();

        await pb
            .collection("users")
            .authWithPassword(data.username, data.password);

        await setPBAuth(pb.authStore.token, pb.authStore.record);

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error, "login(action)");
    }
}

async function logout(): Promise<ActionResponse> {
    try {
        const pb = await createPB();

        pb.authStore.clear();

        setPBAuth(pb.authStore.token, pb.authStore.record);

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error);
    }
}

export { login, logout };
