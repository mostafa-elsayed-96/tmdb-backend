import { Inject, Injectable } from '@nestjs/common';
import TMDB from '@blacktiger/tmdb';
import { TMDB_MODULE_OPTIONS, TmdbModuleOptions } from './tmdb.constants';

@Injectable()
export class TmdbService {
  private client: InstanceType<typeof TMDB>;

  constructor(
    @Inject(TMDB_MODULE_OPTIONS) private readonly options: TmdbModuleOptions,
  ) {
    this.client = new TMDB(
      this.options.apiKey,
      this.options.language ?? 'en-US',
    );
  }

  async getMovieDetails(
    movieId: number,
  ): ReturnType<typeof this.client.movie.details> {
    return await this.client.movie.details(movieId);
  }

  async searchMovies(
    query: string,
    page = 1,
  ): ReturnType<typeof this.client.search.movie> {
    return await this.client.search.movie(query, { page });
  }
}
