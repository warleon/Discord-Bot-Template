import { Body, Controller, HttpCode, Post } from "@nestjs/common";

@Controller("api")
export class ApiController {
    @Post("test")
    @HttpCode(200)
    test(@Body() body: unknown) {
        return body;
    }
}
