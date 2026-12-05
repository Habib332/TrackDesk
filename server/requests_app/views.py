from django.db.models import Count, Q
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ServiceRequest
from .serializers import ServiceRequestSerializer


class ServiceRequestListCreateView(generics.ListCreateAPIView):
    """GET /api/requests/  and  POST /api/requests/"""

    queryset = ServiceRequest.objects.all()
    serializer_class = ServiceRequestSerializer

    def perform_create(self, serializer):
        # New requests always start as Pending, whatever the client sends.
        serializer.save(status=ServiceRequest.Status.PENDING)


class ServiceRequestDetailView(generics.RetrieveUpdateAPIView):
    """GET /api/requests/<id>/  and  PATCH /api/requests/<id>/"""

    queryset = ServiceRequest.objects.all()
    serializer_class = ServiceRequestSerializer
    http_method_names = ["get", "patch", "head", "options"]  # no PUT


class DashboardView(APIView):
    """GET /api/dashboard/"""

    def get(self, request):
        counts = ServiceRequest.objects.aggregate(
            total=Count("id"),
            pending=Count("id", filter=Q(status=ServiceRequest.Status.PENDING)),
            in_progress=Count("id", filter=Q(status=ServiceRequest.Status.IN_PROGRESS)),
            completed=Count("id", filter=Q(status=ServiceRequest.Status.COMPLETED)),
        )
        recent = ServiceRequest.objects.all()[:5]  # model ordering is newest first
        counts["recent"] = ServiceRequestSerializer(recent, many=True).data
        return Response(counts)