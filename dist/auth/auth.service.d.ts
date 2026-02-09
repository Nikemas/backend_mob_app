import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { User } from '../player/entities/user.entity';
import { PlayerStats } from '../player/entities/player-stats.entity';
import { RegisterDto, LoginDto } from './dto';
export declare class AuthService {
    private readonly userRepo;
    private readonly statsRepo;
    private readonly jwtService;
    private readonly config;
    constructor(userRepo: Repository<User>, statsRepo: Repository<PlayerStats>, jwtService: JwtService, config: ConfigService);
    register(dto: RegisterDto): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            nickname: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: string;
            email: string;
            nickname: string;
        };
    }>;
    refresh(userId: string, refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    logout(userId: string): Promise<void>;
    private generateTokens;
    private updateRefreshToken;
}
