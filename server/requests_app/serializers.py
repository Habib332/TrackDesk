from rest_framework import serializers
from .models import ServiceRequest


class ServiceRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceRequest
        fields = [
            "id",
            "title",
            "description",
            "category",
            "submitted_by",
            "status",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]