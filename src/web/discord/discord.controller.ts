import {
    BadRequestException,
    Body,
    Controller,
    HttpCode,
    Post,
    UseGuards,
} from "@nestjs/common";
import { z } from "zod";
import EventManager from "../../lib/eventManager";
import { DiscordSignatureGuard } from "./discord-signature.guard";
import { ZodValidationPipe } from "../common/zod-validation.pipe";

const userDataSchema = z.object({
    avatar: z.string(),
    avatar_decoration_data: z.string().nullable(),
    clan: z.string().nullable(),
    discriminator: z.string(),
    global_name: z.string(),
    id: z.string(),
    public_flags: z.number(),
    username: z.string(),
});

const eventDataSchema = z.object({
    integration_type: z.number(),
    scopes: z.array(z.string()),
    user: userDataSchema,
});

const discordWebhookBodySchema = z.object({
    type: z.number(),
    version: z.number(),
    application_id: z.string(),
    event: z
        .object({
            type: z.string(),
            timestamp: z.string(),
            data: z.unknown(),
        })
        .optional(),
});

export type UserData = z.infer<typeof userDataSchema>;
export type EventData = z.infer<typeof eventDataSchema>;
type DiscordWebhookBody = z.infer<typeof discordWebhookBodySchema>;

async function ApplicationAuthorization(data: unknown) {
    const result = eventDataSchema.safeParse(data);
    if (!result.success) {
        console.error(
            "Invalid APPLICATION_AUTHORIZED payload:",
            z.treeifyError(result.error),
        );
        return;
    }
    EventManager.getInstance().emit("application_authorized", result.data);
}

async function EntitlementCreate(data: unknown) {
    const result = eventDataSchema.safeParse(data);
    if (!result.success) {
        console.error(
            "Invalid ENTITLEMENT_CREATE payload:",
            z.treeifyError(result.error),
        );
        return;
    }
    EventManager.getInstance().emit("entitlement_create", result.data);
}

async function QuestUserEnrollment(data: unknown) {
    EventManager.getInstance().emit("quest_user_enrollment", data);
}

@Controller("api/discord")
export class DiscordController {
    @Post("discord-webhook")
    @UseGuards(DiscordSignatureGuard)
    @HttpCode(204)
    async handleWebhook(
        @Body(new ZodValidationPipe(discordWebhookBodySchema))
        body: DiscordWebhookBody,
    ) {
        if (body.type === 0) {
            return;
        }

        const { event } = body;
        if (!event) {
            throw new BadRequestException("Missing event data");
        }

        switch (event.type) {
            case "APPLICATION_AUTHORIZED":
                await ApplicationAuthorization(event.data);
                break;
            case "ENTITLEMENT_CREATE":
                await EntitlementCreate(event.data);
                break;
            case "QUEST_USER_ENROLLMENT":
                await QuestUserEnrollment(event.data);
                break;
            default:
                console.log("Unknown event type:", event.type);
        }
    }
}
