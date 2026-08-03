package com.vibeguard.backend.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.vibeguard.backend.config.KafkaConfig;
import com.vibeguard.backend.dto.GithubWebhookPayload;
import com.vibeguard.backend.service.GithubWebhookService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class PrOpenedConsumer {

    private static final Logger log = LoggerFactory.getLogger(PrOpenedConsumer.class);

    private final GithubWebhookService githubWebhookService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public PrOpenedConsumer(GithubWebhookService githubWebhookService) {
        this.githubWebhookService = githubWebhookService;
    }

    @KafkaListener(topics = KafkaConfig.PR_OPENED_TOPIC, groupId = "vibeguard-pipeline", autoStartup = "${spring.kafka.consumer.auto-startup:false}")
    public void handlePrOpenedEvent(String eventJson) {
        try {
            log.info("Kafka Consumer received `pr-opened` event payload: {}", eventJson);
            GithubWebhookPayload payload = objectMapper.readValue(eventJson, GithubWebhookPayload.class);
            githubWebhookService.processWebhook(payload);
        } catch (Exception e) {
            log.error("Error processing Kafka `pr-opened` event", e);
        }
    }
}
