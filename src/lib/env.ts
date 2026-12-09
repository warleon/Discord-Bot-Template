import * as dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const boolFromString = z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true");

const envSchema = z.object({
    MONGO_URI: z.string().min(1),
    MONGO_DB_NAME: z.string().min(1),

    DISCORD_TOKEN: z.string().min(1),
    DISCORD_CLIENT_ID: z.string().min(1),
    DISCORD_PUBLIC_KEY: z.string().min(1),
    DISCORD_CLIENT_SECRET: z.string().optional(),
    DISCORD_TEST_GUILD_ID: z.string().optional().default(""),
    DISCORD_USE_GLOBAL_INTERACTIONS: boolFromString,
    REGISTER_INTERACTIONS: boolFromString,

    PORT: z.coerce.number().int().positive().default(3000),
});

export type Env = z.infer<typeof envSchema>;

class EnvManager {
    private static instance: EnvManager;
    readonly env: Env;

    private constructor() {
        const result = envSchema.safeParse(process.env);
        if (!result.success) {
            console.error(
                "Invalid environment variables:",
                z.treeifyError(result.error),
            );
            throw new Error("Invalid environment variables");
        }
        this.env = result.data;
    }

    public static getInstance(): EnvManager {
        if (!EnvManager.instance) {
            EnvManager.instance = new EnvManager();
        }
        return EnvManager.instance;
    }
}

export default EnvManager;
