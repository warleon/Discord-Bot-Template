import { Module } from "@nestjs/common";
import { ApiController } from "./api/api.controller";
import { DiscordController } from "./discord/discord.controller";
import { DiscordSignatureGuard } from "./discord/discord-signature.guard";

@Module({
    controllers: [ApiController, DiscordController],
    providers: [DiscordSignatureGuard],
})
export class WebModule {}
