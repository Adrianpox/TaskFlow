type JwtPayload = {
    userId: string;
    email: string;
};
export declare class JwtService {
    private readonly secret;
    constructor();
    sign(payload: JwtPayload): string;
    verify(token: string): JwtPayload;
}
export {};
//# sourceMappingURL=jwt.service.d.ts.map