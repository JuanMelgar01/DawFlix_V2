package dawflix_api.dto.tmdb;

import java.util.List;

public record TmdbVideosResponseDto(
    List<TmdbVideoDto> results
) {
    
}
