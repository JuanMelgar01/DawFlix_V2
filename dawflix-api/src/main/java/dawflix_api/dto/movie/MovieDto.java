package dawflix_api.dto.movie;

import java.util.List;

public record MovieDto(

        Long id,

        String title,

        String overview,

        String posterUrl,

        String backdropUrl,

        Double rating,

        Integer releaseYear,
        
        Integer runtime,

        String tagline,

        String original_language,

        List<String> genres

) {
}
