package com.shakthisena.backend.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "forum_posts")
public class ForumPost {

    @Id
    private String id;
    private String communityId; // Value-reference to PostgreSQL communities.id
    private String authorUserId; // Value-reference to PostgreSQL users.id
    private String authorName;
    private String title;
    private String body;
    private List<String> tags = new ArrayList<>();
    private int upvotes = 0;
    private String postType = "question"; // 'question', 'discussion'
    private String moderationStatus = "safe"; // 'safe', 'flagged', 'removed'
    private Instant createdAt = Instant.now();

    public ForumPost() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getCommunityId() { return communityId; }
    public void setCommunityId(String communityId) { this.communityId = communityId; }
    public String getAuthorUserId() { return authorUserId; }
    public void setAuthorUserId(String authorUserId) { this.authorUserId = authorUserId; }
    public String getAuthorName() { return authorName; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }
    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }
    public int getUpvotes() { return upvotes; }
    public void setUpvotes(int upvotes) { this.upvotes = upvotes; }
    public String getPostType() { return postType; }
    public void setPostType(String postType) { this.postType = postType; }
    public String getModerationStatus() { return moderationStatus; }
    public void setModerationStatus(String moderationStatus) { this.moderationStatus = moderationStatus; }
    public Instant getCreatedAt() { return createdAt; }
}
