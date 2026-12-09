import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import {
    FastifyAdapter,
    NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { AppModule } from "./app.module";
import EnvManager from "./lib/env";
import EventHandler from "./discord/eventHandler";
import EventManager from "./lib/eventManager";
import Database from "./lib/mongoManager";
import CacheManager from "./lib/cacheManager";
import DiscordManager from "./lib/discordManager";

async function bootstrap() {
    const { env } = EnvManager.getInstance();
    EventHandler.getInstance().then(() => {});
    EventManager.getInstance();
    Database.getInstance();
    CacheManager.getInstance();
    DiscordManager.getInstance();

    const app = await NestFactory.create<NestFastifyApplication>(
        AppModule,
        new FastifyAdapter(),
    );

    const fastifyInstance = app.getHttpAdapter().getInstance();
    fastifyInstance.addContentTypeParser(
        "application/json",
        { parseAs: "buffer" },
        (req, body: Buffer, done) => {
            (req as any).rawBody = body;
            try {
                const json = body.length ? JSON.parse(body.toString()) : {};
                done(null, json);
            } catch (err) {
                done(err as Error, undefined);
            }
        },
    );

    await app.listen(env.PORT, "0.0.0.0");
    console.log(`Server is running on http://localhost:${env.PORT}`);

    EventManager.getInstance().emit(
        "app_ready",
        "Application is ready to accept requests",
    );
}

bootstrap();
