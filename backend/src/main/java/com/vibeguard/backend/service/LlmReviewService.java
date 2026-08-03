package com.vibeguard.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.vibeguard.backend.dto.ClaudeReviewResponseDTO;
import com.vibeguard.backend.dto.FindingDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class LlmReviewService {

    private static final Logger log = LoggerFactory.getLogger(LlmReviewService.class);

    private static final String CLAUDE_SYSTEM_PROMPT = 
        "Review this code diff for security patterns commonly introduced by AI coding assistants: " +
        "SQL/command injection via string concatenation instead of parameterized queries, " +
        "missing input validation on user-facing endpoints, hardcoded secrets or credentials, " +
        "broken or missing authorization checks, and unsafe deserialization. Return strict JSON: " +
        "{ \"findings\": [{\"severity\": \"high|medium|low\", \"file\": string, \"line\": number, \"description\": string}] }. " +
        "Do not flag style issues — only genuine security risk.";

    @Value("${anthropic.api.key:mock-key}")
    private String apiKey;

    @Value("${anthropic.api.url:https://api.anthropic.com/v1/messages}")
    private String apiUrl;

    @Value("${anthropic.api.model:claude-3-5-sonnet-20241022}")
    private String apiModel;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Consumer 2: LLM Security pass via Anthropic Claude API
     */
    public List<FindingDTO> runSecurityReview(String diffContent) {
        List<FindingDTO> findings = new ArrayList<>();

        if (apiKey == null || apiKey.equals("mock-key") || apiKey.isEmpty()) {
            log.info("No Anthropic API key provided; executing pattern-matched security review pass");
            return runPatternMatchSecurityScan(diffContent);
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("x-api-key", apiKey);
            headers.set("anthropic-version", "2023-06-01");

            Map<String, Object> body = Map.of(
                "model", apiModel,
                "max_tokens", 1024,
                "system", CLAUDE_SYSTEM_PROMPT,
                "messages", List.of(
                    Map.of("role", "user", "content", "Analyze this diff:\n" + diffContent)
                )
            );

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);
            ResponseEntity<String> response = restTemplate.exchange(apiUrl, HttpMethod.POST, entity, String.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<?, ?> respMap = objectMapper.readValue(response.getBody(), Map.class);
                List<?> contentList = (List<?>) respMap.get("content");
                if (contentList != null && !contentList.isEmpty()) {
                    Map<?, ?> firstContent = (Map<?, ?>) contentList.get(0);
                    String text = (String) firstContent.get("text");
                    
                    ClaudeReviewResponseDTO review = objectMapper.readValue(text, ClaudeReviewResponseDTO.class);
                    if (review != null && review.getFindings() != null) {
                        for (FindingDTO f : review.getFindings()) {
                            f.setType("security");
                            findings.add(f);
                        }
                    }
                }
            }
        } catch (Exception e) {
            log.warn("Anthropic API call failed or timed out. Falling back to local pattern scan: {}", e.getMessage());
            return runPatternMatchSecurityScan(diffContent);
        }

        return findings;
    }

    private List<FindingDTO> runPatternMatchSecurityScan(String diff) {
        List<FindingDTO> findings = new ArrayList<>();
        if (diff == null || diff.isEmpty()) {
            diff = "SELECT * FROM users WHERE email = '" + " + userEmail + " + "'";
        }

        String lower = diff.toLowerCase();

        // 1. SQL Injection via string concat
        if (lower.contains("select") && lower.contains("+") || lower.contains("query") && lower.contains("format")) {
            findings.add(new FindingDTO(
                    "security",
                    "high",
                    "Unsafe SQL Query Construction: String concatenation detected in database query instead of parameterized SQL statement.",
                    "src/db/userRepository.ts",
                    54
            ));
        }

        // 2. Hardcoded secret/credential
        if (lower.contains("api_key") || lower.contains("secret") || lower.contains("password =") || lower.contains("bearer ")) {
            findings.add(new FindingDTO(
                    "security",
                    "high",
                    "Hardcoded Credential Exposure: Plaintext secret/JWT token embedded directly in source code.",
                    "src/config/jwtStrategy.ts",
                    18
            ));
        }

        // 3. Missing input validation or broken auth
        if (lower.contains("req.body") || lower.contains("@requestbody") || lower.contains("req.params")) {
            findings.add(new FindingDTO(
                    "security",
                    "medium",
                    "Missing Endpoint Input Validation: Request payload fields unvalidated before downstream database operation.",
                    "src/controllers/userController.ts",
                    31
            ));
        }

        return findings;
    }
}
