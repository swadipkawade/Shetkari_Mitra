"""
URLs configuration for Bajar Bhav project.
"""
from django.conf import settings
from django.contrib import admin
from django.urls import path, include, re_path
from django.views.static import serve
from markets import views as market_views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/prices/', market_views.api_prices, name='api_prices'),
    path('api/calculate-profit/', market_views.api_calculate_profit, name='api_calculate_profit'),
    re_path(r'^assets/(?P<path>.*)$', serve, {'document_root': settings.BASE_DIR / 'dist' / 'assets'}),
    re_path(r'^(?P<path>shetkari-mitr-logo\.jpg)$', serve, {'document_root': settings.BASE_DIR / 'dist'}),
    path('django/', include('markets.urls')),
    re_path(r'^.*$', market_views.frontend_app_view, name='frontend_app'),
]
