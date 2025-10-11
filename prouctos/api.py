"""Stubs: module removed; keep file to avoid import errors during development.

This app was deprecated and its models merged into `productos`.
"""

from django.http import HttpResponse

def removed(request):
    return HttpResponse('This module was removed; use /api/productos/ instead.', status=410)

urlpatterns = []
