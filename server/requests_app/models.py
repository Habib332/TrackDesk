from django.db import models


class ServiceRequest(models.Model):
    class Category(models.TextChoices):
        IT_SUPPORT = "IT_SUPPORT", "IT Support"
        MAINTENANCE = "MAINTENANCE", "Maintenance"
        EVENT_ASSISTANCE = "EVENT_ASSISTANCE", "Event Assistance"
        OTHER = "OTHER", "Other"

    class Status(models.TextChoices):
        PENDING = "PENDING", "Pending"
        IN_PROGRESS = "IN_PROGRESS", "In Progress"
        COMPLETED = "COMPLETED", "Completed"

    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=30, choices=Category.choices)
    submitted_by = models.CharField(max_length=100)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.PENDING
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "requests"
        ordering = ["-created_at"]

    def __str__(self):
        return f"#{self.id} {self.title} ({self.get_status_display()})"