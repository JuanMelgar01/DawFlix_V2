package dawflix_api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import dawflix_api.exception.FailSendEmailException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final RestClient restClient = RestClient.create();

    @Value("${spring.mail.from}")
    private String from;

    @Value("${brevo.api-key}")
    private String apiKey;

    @Value("${app.base-url:http://localhost:8084}")
    private String baseUrl;

    public void sendVerificationEmail(String email, String token) {

        String link = baseUrl + "/api/user/verify?token=" + token;

        String htmlContent =
                "<div style='font-family:Arial;padding:20px;background:#0f172a;color:white;border-radius:10px'>" +
                "<h2 style='color:#38bdf8'>Bienvenido a Dawflix 🍿</h2>" +
                "<p>Gracias por registrarte. Para activar tu cuenta, haz clic en el botón:</p>" +

                "<a href='" + link + "' " +
                "style='display:inline-block;margin-top:15px;padding:12px 20px;" +
                "background:#22c55e;color:white;text-decoration:none;border-radius:8px;font-weight:bold'>" +
                "Activar cuenta" +
                "</a>" +

                "<p style='margin-top:20px;font-size:12px;color:#94a3b8'>" +
                "Si no has creado esta cuenta, ignora este correo." +
                "</p>" +
                "</div>";

        Map<String, Object> payload = Map.of(
            "sender", Map.of(
                "name", "Dawflix",
                "email", from
            ),
            "to", List.of(
                Map.of("email", email)
            ),
            "subject", "Activa tu cuenta en Dawflix 🎬",
            "htmlContent", htmlContent
        );

        try {

            restClient.post()
                .uri("https://api.brevo.com/v3/smtp/email")
                .header("api-key", apiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(payload)
                .retrieve()
                .toBodilessEntity();

        } catch (Exception e) {
            throw new FailSendEmailException(
                "Error enviando email de verificación: " + e.getMessage()
            );
        }
    }

    public void sendPasswordRecovery() {

    }

    public void sendWelcomeEmail() {

    }
}
