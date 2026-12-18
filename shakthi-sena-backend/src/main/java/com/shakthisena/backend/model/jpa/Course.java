package com.shakthisena.backend.model.jpa;

import jakarta.persistence.*;
import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String category;

    @Column(name = "estimated_minutes", nullable = false)
    private int estimatedMinutes = 5;

    @Column(name = "difficulty_level", nullable = false)
    private String difficultyLevel = "Beginner";

    @Column(name = "scenario_narrative", nullable = false, columnDefinition = "TEXT")
    private String scenarioNarrative;

    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt = OffsetDateTime.now();

    public Course() {}

    public UUID getId() { return id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public int getEstimatedMinutes() { return estimatedMinutes; }
    public void setEstimatedMinutes(int estimatedMinutes) { this.estimatedMinutes = estimatedMinutes; }
    public String getDifficultyLevel() { return difficultyLevel; }
    public void setDifficultyLevel(String difficultyLevel) { this.difficultyLevel = difficultyLevel; }
    public String getScenarioNarrative() { return scenarioNarrative; }
    public void setScenarioNarrative(String scenarioNarrative) { this.scenarioNarrative = scenarioNarrative; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
}
