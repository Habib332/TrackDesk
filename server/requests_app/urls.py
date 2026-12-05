from django.urls import path
from .views import (
    DashboardView,
    ServiceRequestDetailView,
    ServiceRequestListCreateView,
)

urlpatterns = [
    path("requests/", ServiceRequestListCreateView.as_view(), name="request-list"),
    path("requests/<int:pk>/", ServiceRequestDetailView.as_view(), name="request-detail"),
    path("dashboard/", DashboardView.as_view(), name="dashboard"),
]