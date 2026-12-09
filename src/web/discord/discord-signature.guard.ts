import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";
import { FastifyRequest } from "fastify";
import nacl from "tweetnacl";
import EnvManager from "../../lib/env";

export interface RawBodyRequest extends FastifyRequest {
    rawBody?: Buffer;
}

@Injectable()
export class DiscordSignatureGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const req = context.switchToHttp().getRequest<RawBodyRequest>();
        const signature = req.headers["x-signature-ed25519"];
        const timestamp = req.headers["x-signature-timestamp"];
        const { env } = EnvManager.getInstance();
        const publicKey = env.DISCORD_PUBLIC_KEY;

        if (
            !signature ||
            !timestamp ||
            typeof signature !== "string" ||
            typeof timestamp !== "string" ||
            !req.rawBody
        ) {
            throw new UnauthorizedException("Invalid request signature");
        }

        const isVerified = nacl.sign.detached.verify(
            Buffer.concat([Buffer.from(timestamp), req.rawBody]),
            Buffer.from(signature, "hex"),
            Buffer.from(publicKey, "hex"),
        );

        if (!isVerified) {
            throw new UnauthorizedException("Invalid request signature");
        }

        return true;
    }
}
