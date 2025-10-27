import { Module, Global, DynamicModule } from '@nestjs/common';
import { TmdbService } from './tmdb.service';
import { TMDB_MODULE_OPTIONS, TmdbModuleOptions } from './tmdb.constants';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({})
@Global()
export class TmdbModule {
  static forRoot(options: TmdbModuleOptions): DynamicModule {
    return {
      module: TmdbModule,
      providers: [
        {
          provide: TMDB_MODULE_OPTIONS,
          useValue: options,
        },
        TmdbService,
      ],
      exports: [TmdbService],
    };
  }

  static forRootAsync(): DynamicModule {
    return {
      module: TmdbModule,
      imports: [ConfigModule],
      providers: [
        {
          provide: TMDB_MODULE_OPTIONS,
          useFactory: (configService: ConfigService) => ({
            apiKey: configService.get<string>('TMDB_API_KEY'),
            language: 'en-US',
          }),
          inject: [ConfigService],
        },
        TmdbService,
      ],
      exports: [TmdbService],
    };
  }
}
