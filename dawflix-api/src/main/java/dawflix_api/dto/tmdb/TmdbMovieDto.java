package dawflix_api.dto.tmdb;

import java.util.List;

public record TmdbMovieDto(

        Long id,

        String title,

        String overview,

        String poster_path,

        String backdrop_path,

        Double vote_average,

        String release_date,
        
        Integer runtime,

        String tagline,

        String original_language,

        List<GenreDto> genres

) {
}
