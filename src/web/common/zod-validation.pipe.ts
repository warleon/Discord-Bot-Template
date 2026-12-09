import {
    ArgumentMetadata,
    BadRequestException,
    PipeTransform,
} from "@nestjs/common";
import { z, ZodType } from "zod";

export class ZodValidationPipe implements PipeTransform {
    constructor(private readonly schema: ZodType) {}

    transform(value: unknown, _metadata: ArgumentMetadata) {
        const result = this.schema.safeParse(value);
        if (!result.success) {
            throw new BadRequestException(z.treeifyError(result.error));
        }
        return result.data;
    }
}
